import { Component } from 'react'

// This component sits outside LanguageProvider, so it keeps its own text.
const TEXT = {
  en: {
    title: 'Something went wrong',
    message: 'Please try refreshing the page.',
    retry: 'Try Again',
  },
  km: {
    title: 'មានបញ្ហាកើតឡើង',
    message: 'សូមសាកផ្ទុកទំព័រឡើងវិញ។',
    retry: 'ព្យាយាមម្តងទៀត',
  },
}

function getText() {
  try {
    return TEXT[localStorage.getItem('taskflow-language')] || TEXT.en
  } catch {
    return TEXT.en
  }
}

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false })
  }

  render() {
    if (this.state.hasError) {
      const text = getText()
      return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900 px-4">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
              {text.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              {text.message}
            </p>
            <button
              onClick={this.handleReset}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              {text.retry}
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
