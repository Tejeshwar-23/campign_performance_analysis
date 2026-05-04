import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CheckCircle, AlertCircle, TrendingUp, DollarSign, Target } from 'lucide-react';

const ResultView = ({ data }) => {
  if (!data) return null;

  const { prediction, probability, insights, decisions, metrics, explanation } = data;

  const importanceData = Object.entries(explanation).map(([name, value]) => ({
    name: name.replace('_', ' '),
    value: value * 100
  })).sort((a, b) => b.value - a.value);

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Probability Gauge Mock */}
      <div className="glass-card" style={{ textAlign: 'center' }}>
        <h2 className="text-muted">Prediction Confidence</h2>
        <div style={{ fontSize: '4rem', fontWeight: '800', color: prediction === 1 ? 'var(--success)' : 'var(--danger)' }}>
          {(probability * 100).toFixed(1)}%
        </div>
        <p style={{ fontWeight: '600' }}>
          {prediction === 1 ? 'HIGH CONVERSION LIKELIHOOD' : 'LOW CONVERSION LIKELIHOOD'}
        </p>
      </div>

      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={20} color="var(--primary)" />
            <span>ROI Forecast</span>
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{metrics.roi_forecast}x</div>
        </div>
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Target size={20} color="var(--primary)" />
            <span>Efficiency Score</span>
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{metrics.efficiency_score}/100</div>
        </div>
      </div>

      {/* Explainability Chart */}
      <div className="glass-card">
        <h2>Driver Analysis (Explainability)</h2>
        <div style={{ height: '200px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={importanceData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={120} stroke="var(--text-muted)" fontSize={12} />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '8px' }}
              />
              <Bar dataKey="value" fill="var(--primary)" radius={[0, 4, 4, 0]}>
                {importanceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? 'var(--primary)' : 'var(--border)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Strategic Decisions */}
      <div className="glass-card">
        <h2>Strategic Recommendations</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {decisions.map((d, i) => (
            <div key={i} style={{ borderLeft: '4px solid var(--primary)', paddingLeft: '1rem' }}>
              <div style={{ fontWeight: '700', fontSize: '1rem' }}>{d.title}</div>
              <div style={{ color: 'var(--success)', fontSize: '0.9rem', fontWeight: '600' }}>Action: {d.action}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{d.reason}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultView;
