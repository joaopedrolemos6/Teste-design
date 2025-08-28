import React, { Component, ErrorInfo, ReactNode } from 'react';
import { analytics } from '../../utils/analytics';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  errorInfo: string | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorInfo: error.message,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // Track error
    analytics.track('error_boundary_triggered', {
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
    });
  }

  private handleRetry = () => {
    this.setState({ hasError: false, errorInfo: null });
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
          <div className="text-center max-w-md mx-auto">
            <div className="w-16 h-16 bg-gradient-to-br from-[#F95738] to-[#0D3B66] rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-white font-bold text-xl">!</span>
            </div>
            <h1 className="text-2xl font-bold text-[#333333] mb-4">Ops! Algo deu errado</h1>
            <p className="text-[#333333]/80 mb-6">
              Encontramos um erro inesperado. Nossa equipe foi notificada automaticamente.
            </p>
            {process.env.NODE_ENV === 'development' && this.state.errorInfo && (
              <div className="bg-gray-100 p-4 rounded-lg mb-6 text-left">
                <p className="text-xs text-gray-600 font-mono">{this.state.errorInfo}</p>
              </div>
            )}
            <div className="space-y-3">
              <button
                onClick={this.handleRetry}
                className="w-full bg-[#0D3B66] text-white px-6 py-3 rounded-lg hover:bg-[#0D3B66]/90 transition-colors"
              >
                Tentar Novamente
              </button>
              <button
                onClick={() => window.location.href = '/'}
                className="w-full text-[#333333] hover:text-[#0D3B66] transition-colors"
              >
                Voltar ao Início
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}