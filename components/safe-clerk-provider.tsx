'use client';

import React, { Component } from 'react';
import { ClerkProvider } from '@clerk/nextjs';

interface State {
  hasError: boolean;
}

export class SafeClerkProvider extends Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn('ClerkProvider failed:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return this.props.children;
    }

    const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

    if (!publishableKey) {
      return <>{this.props.children}</>;
    }

    return <ClerkProvider publishableKey={publishableKey}>{this.props.children}</ClerkProvider>;
  }
}
