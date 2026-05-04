import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

const CampaignForm = ({ onPredict, loading }) => {
  const [formData, setFormData] = useState({
    Campaign_Type: 'Email',
    Channel_Used: 'Facebook',
    Customer_Segment: 'Fashionistas',
    Acquisition_Cost: 15000,
    CTR: 0.05,
    Engagement_Score: 7.5
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'Acquisition_Cost' || name === 'CTR' || name === 'Engagement_Score' 
        ? parseFloat(value) 
        : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onPredict(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card fade-in">
      <h2 className="text-gradient">Campaign Configuration</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label>Campaign Type</label>
          <select name="Campaign_Type" value={formData.Campaign_Type} onChange={handleChange}>
            {['Email', 'Social Media', 'Search', 'Display', 'Influencer'].map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Channel Used</label>
          <select name="Channel_Used" value={formData.Channel_Used} onChange={handleChange}>
            {['Google Ads', 'Facebook', 'Instagram', 'YouTube', 'Email', 'Twitter'].map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Customer Segment</label>
          <select name="Customer_Segment" value={formData.Customer_Segment} onChange={handleChange}>
            {['Fashionistas', 'Tech Enthusiasts', 'Outdoor Adventurers', 'Health & Wellness', 'Travelers'].map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Acquisition Cost ($)</label>
          <input 
            type="number" 
            name="Acquisition_Cost" 
            value={formData.Acquisition_Cost} 
            onChange={handleChange}
            min="1"
          />
        </div>

        <div className="form-group">
          <label>CTR (0.0 - 1.0)</label>
          <input 
            type="number" 
            step="0.001"
            name="CTR" 
            value={formData.CTR} 
            onChange={handleChange}
            min="0"
            max="1"
          />
        </div>

        <div className="form-group">
          <label>Engagement Score (0-10)</label>
          <input 
            type="number" 
            step="0.1"
            name="Engagement_Score" 
            value={formData.Engagement_Score} 
            onChange={handleChange}
            min="0"
            max="10"
          />
        </div>
      </div>

      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? (
          <><Loader2 className="animate-spin" style={{ marginRight: '8px', display: 'inline' }} /> Analyzing...</>
        ) : (
          <><Send style={{ marginRight: '8px', display: 'inline' }} size={18} /> Run AI Analysis</>
        )}
      </button>
    </form>
  );
};

export default CampaignForm;
