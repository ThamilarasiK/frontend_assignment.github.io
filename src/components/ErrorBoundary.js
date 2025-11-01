import React from "react";
import "./ErrorBoundary.css"; // import external styles for a clean look

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("⚠️ App crashed in a child component:", error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-card fade-in">
            <h2>😔 Oops! Something went wrong</h2>
            <p>
              Don’t worry — the app encountered a small issue.  
              You can safely refresh and try again.
            </p>
            <button onClick={this.handleReload}>🔄 Reload App</button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
