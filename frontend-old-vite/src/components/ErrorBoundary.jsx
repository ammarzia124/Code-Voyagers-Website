import { Component } from 'react'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary]', error, info?.componentStack)
    } else {
      console.error('[ErrorBoundary]', error)
    }
  }

  handleReset = () => {
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) {
      return <>{this.props.children}</>
    }

    return (
      <main className="min-h-screen flex items-center justify-center bg-base">
        <div className="section-padding">
          <div className="container-width">
            <div
              role="alert"
              className="mx-auto max-w-xl text-center bg-surface border border-border rounded-lg shadow-card px-6 py-14 sm:px-12"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-lg bg-brand-light flex items-center justify-center">
                <span className="text-display-md font-display font-bold text-brand">!</span>
              </div>
              <h1 className="text-display-md font-display font-bold text-text-primary mb-3">
                Something went wrong
              </h1>
              <p className="text-text-body mb-8 max-w-md mx-auto">
                This section did not load as expected. Nothing you did caused it. Try again, or head back
                to the homepage and pick up where you left off.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Button variant="outline" className="group" asChild>
                  <a href="/">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Go Home
                  </a>
                </Button>
                <Button className="group" onClick={this.handleReset}>
                  <RotateCcw className="w-4 h-4" />
                  Try Again
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    )
  }
}

export default ErrorBoundary