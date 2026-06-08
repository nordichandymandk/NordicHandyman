'use client';

import React, { Component } from 'react';
import { ClerkProvider } from '@clerk/nextjs';

interface SafeClerkProviderState {
  hasError: boolean;
}

export class SafeClerkProvider extends Component<
  { children: React.ReactNode },
  SafeClerkProviderState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.warn('ClerkProvider failed to initialize:', error.message, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.children;
    }

    try {
      return <ClerkProvider>{this.props.children}</ClerkProvider>;
    } catch {
      return this.props.children;
    }
  }
}
