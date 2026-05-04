import React, { useState, useEffect } from 'react';
import CampaignForm from '../components/CampaignForm';
import ResultView from '../components/ResultView';
import AnalyticsDashboard from '../components/AnalyticsDashboard';
import ErrorBoundary from '../components/ErrorBoundary';
import { predictCampaign, getHealth } from '../services/api';
import { LayoutDashboard, BarChart3, Database, ShieldCheck } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('prediction');
  const [predictionResult, setPredictionResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [metadata, setMetadata] = useState(null);

  useEffect(() => {
    getHealth().then(res => setMetadata(res.data.model_metadata)).catch(() => {});
  }, []);

  const handlePredict = async (formData) => {
    setLoading(true);
    setPredictionResult(null);
    try {
      const response = await predictCampaign(formData);
      setPredictionResult(response.data);
    } catch (error) {
      console.error("Prediction Error:", error);
      alert(error.response?.data?.error || "Connection failure");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      {/* Header */}
      <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '8px' }}>
              <LayoutDashboard color="white" size={24} />
            </div>
            <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.875rem', letterSpacing: '0.1em' }}>MARKETING AI ENGINE</span>
          </div>
          <h1>Campaign Performance <span className="text-gradient">Intelligence</span></h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Production-grade predictive analytics for high-conversion marketing strategies.</p>
        </div>
        
        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--card-bg)', padding: '0.4rem', borderRadius: '10px' }}>
          <button 
            onClick={() => setActiveTab('prediction')}
            style={{ 
              background: activeTab === 'prediction' ? 'var(--primary)' : 'transparent',
              color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '7px', cursor: 'pointer', fontWeight: '600'
            }}
          >
            <Database size={16} style={{ display: 'inline', marginRight: '6px' }} /> Predict
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            style={{ 
              background: activeTab === 'analytics' ? 'var(--primary)' : 'transparent',
              color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '7px', cursor: 'pointer', fontWeight: '600'
            }}
          >
            <BarChart3 size={16} style={{ display: 'inline', marginRight: '6px' }} /> Analytics
          </button>
        </div>
      </header>

      {/* Main Content with Error Boundary */}
      <ErrorBoundary>
        <main>
          {activeTab === 'prediction' ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
              <CampaignForm onPredict={handlePredict} loading={loading} />
              <ResultView data={predictionResult} />
            </div>
          ) : (
            <AnalyticsDashboard />
          )}
        </main>
      </ErrorBoundary>

      {/* Footer / Governance Layer */}
      <footer style={{ marginTop: '4rem', padding: '2rem 0', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          <ShieldCheck size={16} color="var(--success)" />
          <span>Model Governance active</span>
          {metadata && (
            <span style={{ marginLeft: '1rem' }}>
              Ver: {metadata.version} | ROC-AUC: {metadata.training_accuracy_roc_auc} | Dev: {metadata.developer}
            </span>
          )}
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          © 2024 Marketing Campaign Intelligence • v1.0.0
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
