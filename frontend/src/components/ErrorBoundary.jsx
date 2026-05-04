import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Frontend Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-fallback">
          <h2>Something went wrong in the Dashboard.</h2>
          <p>{this.state.error?.message || 'Unexpected UI failure'}</p>
          <button onClick={() => window.location.reload()}>Reload Page</button>
          <style>{`
            .error-boundary-fallback {
              padding: 2rem;
              background: #fee2e2;
              border: 1px solid #ef4444;
              border-radius: 8px;
              color: #b91c1c;
              text-align: center;
              margin: 2rem;
            }
            button {
              background: #b91c1c;
              color: white;
              border: none;
              padding: 0.5rem 1rem;
              border-radius: 4px;
              cursor: pointer;
              margin-top: 1rem;
            }
          `}</style>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
