import joblib
import pandas as pd
from sklearn.pipeline import Pipeline

# Load the model
try:
    model = joblib.load('marketing_model.pkl')
    print("Model loaded successfully.")
    
    # Check if it's a pipeline and try to extract categories from preprocessor if possible
    if isinstance(model, Pipeline):
        preprocessor = model.named_steps.get('preprocessor')
        if preprocessor:
            for name, transformer, columns in preprocessor.transformers_:
                if name == 'cat':
                    # This depends on scikit-learn version and if it was fitted
                    try:
                        categories = transformer.categories_
                        for i, col in enumerate(columns):
                            print(f"Categories for {col}: {categories[i]}")
                    except:
                        print("Could not extract categories directly from transformer.")
except Exception as e:
    print(f"Error: {e}")
