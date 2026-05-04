from pydantic import BaseModel, Field, validator
from typing import List

# --- Centralized Feature Schema ---
# This ensures that both training and inference use the exact same definition

CATEGORICAL_FEATURES = {
    "Campaign_Type": ['Email', 'Social Media', 'Search', 'Display', 'Influencer'],
    "Channel_Used": ['Google Ads', 'Facebook', 'Instagram', 'YouTube', 'Email', 'Twitter'],
    "Customer_Segment": ['Fashionistas', 'Tech Enthusiasts', 'Outdoor Adventurers', 'Health & Wellness', 'Travelers']
}

NUMERIC_FEATURES = ["Acquisition_Cost", "CTR", "Engagement_Score"]

FEATURE_ORDER = [
    "Campaign_Type",
    "Channel_Used",
    "Customer_Segment",
    "Acquisition_Cost",
    "CTR",
    "Engagement_Score"
]

class CampaignInput(BaseModel):
    Campaign_Type: str = Field(..., description="Type of the campaign")
    Channel_Used: str = Field(..., description="Channel used for the campaign")
    Customer_Segment: str = Field(..., description="Target customer segment")
    Acquisition_Cost: float = Field(..., gt=0, description="Cost of acquiring a customer")
    CTR: float = Field(..., ge=0, le=1, description="Click-Through Rate")
    Engagement_Score: float = Field(..., ge=0, le=10, description="Engagement score (0-10)")

    @validator('Campaign_Type')
    def validate_campaign_type(cls, v):
        if v not in CATEGORICAL_FEATURES["Campaign_Type"]:
            raise ValueError(f'Campaign_Type must be one of {CATEGORICAL_FEATURES["Campaign_Type"]}')
        return v

    @validator('Channel_Used')
    def validate_channel(cls, v):
        if v not in CATEGORICAL_FEATURES["Channel_Used"]:
            raise ValueError(f'Channel_Used must be one of {CATEGORICAL_FEATURES["Channel_Used"]}')
        return v

    @validator('Customer_Segment')
    def validate_segment(cls, v):
        if v not in CATEGORICAL_FEATURES["Customer_Segment"]:
            raise ValueError(f'Customer_Segment must be one of {CATEGORICAL_FEATURES["Customer_Segment"]}')
        return v
