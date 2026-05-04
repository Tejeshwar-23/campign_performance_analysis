# 📊 Marketing Campaign Performance AI Dashboard

A professional, full-stack AI application that predicts marketing campaign success using a pre-trained Random Forest model. This project integrates machine learning inference with a modern dashboard to provide actionable business insights and advanced analytics.

---

## 🚀 Quick Start: How to Run

### 1. Prerequisites
- **Python 3.10+**
- **Node.js 18+**
- **npm** (comes with Node.js)

### 2. Backend Setup
1. Open a terminal in the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the Flask server:
   ```bash
   python app.py
   ```
   *The backend will run on `http://localhost:5000`.*

### 3. Frontend Setup
1. Open a new terminal in the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The dashboard will be available at `http://localhost:5173`.*

---

## 🧠 Key Features

### **Predictive Intelligence**
- **AI Prediction Engine**: Predicts "High Conversion" probability (0/1).
- **Explainability**: SHAP-style individual prediction drivers visualized in the UI.
- **Business Outcome Layer**: Automatically translates ML scores into strategic decisions (e.g., "Aggressive Budget Scaling").

### **Enterprise Analytics**
- **Conversion Trends**: Track multi-month performance fluctuations.
- **Channel ROI Comparison**: Compare effectiveness across Facebook, Google Ads, YouTube, etc.
- **Segment Heatmaps**: Visualize performance ranking by customer segments.

### **Production-Grade Architecture**
- **API Versioning**: Scalable REST API using `/api/v1/`.
- **Strict Data Contracts**: Pydantic validation for all incoming payloads.
- **Model Governance**: Metadata tracking for model version and accuracy metrics.
- **UI Safety**: React Error Boundaries to prevent full-screen crashes.

---

## 🛠 Tech Stack
- **ML Engine**: Scikit-Learn (Random Forest), Pandas, Joblib.
- **Backend**: Flask (Python), Pydantic (Validation).
- **Frontend**: React (Vite), Recharts (Visualization), Lucide-React (Icons), Axios.

---

## 📂 Project Structure
```text
Marketing Campaign_analysis/
├── backend/
│   ├── app.py             # Versioned Flask API
│   ├── schema.py          # Centralized feature definitions
│   ├── marketing_model.pkl # Pre-trained ML model
│   └── requirements.txt   # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Dashboard layout
│   │   └── services/      # API service layer (Axios)
│   └── package.json       # JS dependencies
└── README.md              # Project documentation
```

---

## ✅ Support & Development
Developed as a production-grade portfolio project. For technical issues, ensure the `marketing_model.pkl` file is present in the `backend/` directory and both servers are running concurrently.
