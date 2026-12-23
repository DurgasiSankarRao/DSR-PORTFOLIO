"use client";

import {
  Component,
  type ErrorInfo,
  type ReactNode,
} from "react";

interface ExperienceErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ExperienceErrorBoundaryState {
  hasError: boolean;
}

export default class ExperienceErrorBoundary extends Component<
  ExperienceErrorBoundaryProps,
  ExperienceErrorBoundaryState
> {
  constructor(props: ExperienceErrorBoundaryProps) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(): ExperienceErrorBoundaryState {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[DSR Experience] 3D rendering failed.",
        error,
        errorInfo
      );
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }

    return this.props.children;
  }
}