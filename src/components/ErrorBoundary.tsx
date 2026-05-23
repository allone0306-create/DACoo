import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-center px-6">
          <div className="space-y-4">
            <p className="text-[10px] tracking-[0.5em] text-[#c5a059] uppercase font-mono">System Error</p>
            <h2 className="text-2xl font-serif-sc text-white/80">页面加载出现问题</h2>
            <p className="text-sm text-white/40 font-light">请刷新页面重试</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 border border-[#c5a059]/40 text-[#c5a059] text-xs tracking-widest uppercase hover:bg-[#c5a059]/10 transition-all"
            >
              刷新页面
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
