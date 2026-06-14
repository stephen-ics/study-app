import { Component } from 'react'
import type { PropsWithChildren } from 'react'

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  private reloadApp = () => {
    window.location.reload()
  }

  private resetLocalState = () => {
    Object.keys(window.localStorage).forEach((key) => {
      if (key.startsWith('wonderspace:')) {
        window.localStorage.removeItem(key)
      }
    })

    window.location.assign('/p')
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    return (
      <main className="error-screen" role="alert" aria-live="assertive">
        <section className="error-card" aria-label="Local reconstruction fallback">
          <span className="error-card__eyebrow">Phase 6 fallback</span>
          <h1>Local reconstruction paused</h1>
          <p>
            A local rendering problem was caught before it could blank the workspace. Reload the
            app, or reset only the sanitized WonderSpace reconstruction state.
          </p>
          <div className="error-card__actions">
            <button className="primary-action" type="button" onClick={this.reloadApp}>
              Reload App
            </button>
            <button className="secondary-action" type="button" onClick={this.resetLocalState}>
              Reset Local State
            </button>
          </div>
        </section>
      </main>
    )
  }
}
