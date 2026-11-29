import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleTryAgain = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white p-6 text-center text-black">
          <h1 className="text-xl font-bold">Something went wrong!</h1>
          <p className="mt-2 text-sm">
            An unexpected error occurred.
            <br />
            Please try again.
          </p>
          <button
            type="button"
            onClick={this.handleTryAgain}
            className="mt-4 bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
