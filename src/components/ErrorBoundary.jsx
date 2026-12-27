import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught an error:', error, info);
  }

  handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-brand-bg px-4">
          <div className="max-w-md w-full text-center bg-white rounded-2xl shadow-lg p-10">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-brand-sea/10 flex items-center justify-center">
              <span className="text-2xl">⚠️</span>
            </div>
            <h1 className="font-[Sora] text-xl font-bold text-brand-blue-dark mb-2">
              Something went wrong
            </h1>
            <p className="text-gray-500 text-sm mb-6">
              An unexpected error occurred while loading this page. Please try again.
            </p>
            <button
              onClick={this.handleReset}
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-brand-blue text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-blue-dark transition-all duration-200 cursor-pointer"
            >
              Try Again
            </button>
            <a
              href="/"
              className="block mt-4 text-sm text-brand-blue hover:text-brand-blue-dark transition-colors"
            >
              Back to Home
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
