import { Component } from "react";
import RateLimitPage from "@/pages/RateLimit"
import GenericErrorPage from "@/pages/GenericError"

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    const { error } = this.state;

    if (error) {
      if (error.status === 429) return <RateLimitPage />;
      return <GenericErrorPage />;
    }

    return this.props.children;
  }
}