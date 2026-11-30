import React, { StrictMode, Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './styles/salekit.css';
import App from './App.tsx';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class RootErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('UTECH Frontend Caught Error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '30px',
          backgroundColor: '#073f30',
          color: '#ffffff',
          fontFamily: 'system-ui, sans-serif',
          textAlign: 'center'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '40px',
            borderRadius: '24px',
            backdropFilter: 'blur(16px)',
            maxWidth: '680px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)'
          }}>
            <h1 style={{ fontSize: '1.8rem', marginBottom: '12px', color: '#4eedb2' }}>
              ⚠️ UTECH Campus - Đang khởi tạo lại
            </h1>
            <p style={{ color: '#d1e3d9', marginBottom: '20px', lineHeight: 1.6 }}>
              Hệ thống phát hiện một thay đổi giao diện đang được đồng bộ. Vui lòng nhấn nút bên dưới để tải lại trang.
            </p>
            <pre style={{
              background: 'rgba(0, 0, 0, 0.4)',
              padding: '14px',
              borderRadius: '10px',
              textAlign: 'left',
              fontSize: '0.85rem',
              color: '#f9c640',
              overflowX: 'auto',
              marginBottom: '24px'
            }}>
              {this.state.error?.message || 'Unknown Error'}
            </pre>
            <button
              onClick={() => window.location.reload()}
              style={{
                backgroundColor: '#08734d',
                color: '#ffffff',
                border: 'none',
                padding: '12px 28px',
                borderRadius: '99px',
                fontWeight: 700,
                fontSize: '1rem',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(8, 115, 77, 0.4)'
              }}
            >
              🔄 Tải lại trang (Reload)
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </StrictMode>,
);
