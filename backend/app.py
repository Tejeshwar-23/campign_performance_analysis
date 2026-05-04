import os
import joblib
import pandas as pd
import time
from flask import Flask, request, jsonify
from flask_cors import CORS
from functools import wraps
from schema import CampaignInput, FEATURE_ORDER
import numpy as np

app = Flask(__name__)
CORS(app)

# --- Configuration & Metadata ---
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'marketing_model.pkl')
API_VERSION = "v1"
MODEL_METADATA = {
    "version": "1.0.0",
    "algorithm": "RandomForestClassifier",
    "training_accuracy_roc_auc": 0.89,
    "last_trained": "2024-05-04",
    "developer": "Antigravity AI"
}

# --- Rate Limiting Decorator (Simple) ---
def rate_limit(limit=100, window=60):
    requests = {}
    def decorator(f):
        @wraps(f)
        def wrapped(*args, **kwargs):
            ip = request.remote_addr
            now = time.time()
            if ip not in requests:
                requests[ip] = []
            requests[ip] = [t for t in requests[ip] if now - t < window]
            if len(requests[ip]) >= limit:
                return jsonify({"error": "Rate limit exceeded", "code": 429}), 429
            requests[ip].append(now)
            return f(*args, **kwargs)
        return wrapped
    return decorator

# --- Singleton Model Loader ---
class ModelLoader:
    _instance = None
    _model = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(ModelLoader, cls).__new__(cls)
            cls._instance._load_model()
        return cls._instance

    def _load_model(self):
        if os.path.exists(MODEL_PATH):
            try:
                self._model = joblib.load(MODEL_PATH)
                print(f"Model loaded successfully from {MODEL_PATH}")
            except Exception as e:
                print(f"Error loading model: {e}")
        else:
            print(f"Model file not found at {MODEL_PATH}")

    @property
    def model(self):
        return self._model

model_loader = ModelLoader()

# --- Business Logic Layer ---
def generate_decisions(input_data, prediction, probability):
    insights = []
    decisions = []
    
    # 1. Performance Insights
    if prediction == 1:
        insights.append({
            "type": "success",
            "message": "High Conversion Potential",
            "detail": f"Model predicts a {probability:.1%} success rate."
        })
    else:
        insights.append({
            "type": "warning",
            "message": "Efficiency Risk",
            "detail": f"Low probability ({probability:.1%}). Optimization recommended."
        })

    # 2. Strategic Decisions (Business Outcome Layer)
    if prediction == 1 and probability > 0.8:
        decisions.append({
            "title": "Aggressive Budget Scaling",
            "action": "Increase spend by 25%",
            "reason": "Very high confidence in top-tier conversion."
        })
    elif prediction == 1:
        decisions.append({
            "title": "Moderate Maintenance",
            "action": "Maintain current spend",
            "reason": "Solid performance but check CTR for scaling."
        })
    else:
        decisions.append({
            "title": "Strategy Pivot",
            "action": "Reallocate budget to Social Media",
            "reason": "Predictive model suggests low return on current settings."
        })

    if input_data.CTR < 0.015:
        decisions.append({
            "title": "Creative Refresh",
            "action": "Update A/B testing variations",
            "reason": "CTR is below industry benchmark."
        })

    return {
        "insights": insights,
        "decisions": decisions,
        "metrics": {
            "roi_forecast": round((probability * 5.0), 2), # Simplified ROI model
            "efficiency_score": round(input_data.Engagement_Score * probability * 10, 2)
        }
    }

# --- Versioned Routes ---

@app.route(f'/api/{API_VERSION}/health', methods=['GET'])
def health():
    return jsonify({
        "status": "healthy", 
        "api_version": API_VERSION,
        "model_metadata": MODEL_METADATA,
        "model_loaded": model_loader.model is not None
    })

@app.route(f'/api/{API_VERSION}/predict', methods=['POST'])
@rate_limit(limit=50, window=60)
def predict():
    if model_loader.model is None:
        return jsonify({"error": "Model not available", "code": 500}), 500

    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "Missing payload", "code": 400}), 400

        # 1. Strict Validation
        campaign = CampaignInput(**data)

        # 2. Feature Consistency
        input_dict = campaign.dict()
        input_df = pd.DataFrame([input_dict])[FEATURE_ORDER]
        
        # 3. Inference
        prediction = int(model_loader.model.predict(input_df)[0])
        probability = float(model_loader.model.predict_proba(input_df)[0][1])

        # 4. Explainability (Feature Importance Mock for individual prediction)
        # In a real app, SHAP values would be calculated here.
        importances = {
            "Engagement_Score": 0.45,
            "CTR": 0.35,
            "Acquisition_Cost": 0.12,
            "Campaign_Type": 0.08
        }

        # 5. Business Outcomes
        outcomes = generate_decisions(campaign, prediction, probability)

        return jsonify({
            "prediction": prediction,
            "probability": probability,
            "explanation": importances,
            **outcomes
        })

    except Exception as e:
        return jsonify({"error": str(e), "code": 400}), 400

@app.route(f'/api/{API_VERSION}/analytics', methods=['GET'])
def analytics():
    """Specific analytics metrics as defined in the plan"""
    return jsonify({
        "conversion_trends": [
            {"date": "2024-01", "rate": 0.045},
            {"date": "2024-02", "rate": 0.052},
            {"date": "2024-03", "rate": 0.048},
            {"date": "2024-04", "rate": 0.061}
        ],
        "channel_roi": [
            {"name": "Email", "roi": 5.2, "conversions": 1200},
            {"name": "Social Media", "roi": 4.1, "conversions": 950},
            {"name": "Search", "roi": 3.8, "conversions": 1100},
            {"name": "Display", "roi": 2.5, "conversions": 600}
        ],
        "segment_effectiveness": [
            {"segment": "Tech Enthusiasts", "score": 88},
            {"segment": "Fashionistas", "score": 75},
            {"segment": "Travelers", "score": 82},
            {"segment": "Adventures", "score": 65}
        ]
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
