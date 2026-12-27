import { useEffect, useState } from 'react'

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...')
  const [backendHealthy, setBackendHealthy] = useState(false)

  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await fetch('/api/health')

        if (!response.ok) {
          throw new Error('Backend request failed')
        }

        const data = await response.json()

        setBackendStatus(data.status)
        setBackendHealthy(data.status === 'healthy')
      } catch {
        setBackendStatus('Unavailable')
        setBackendHealthy(false)
      }
    }

    checkBackend()
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Kubernetes Mastery</p>
          <h1>Cloud-Native Application</h1>
          <p className="subtitle">
            A production-oriented application evolving from local development
            to Kubernetes and Amazon EKS.
          </p>
        </div>
      </header>

      <main className="app-main">
        <section className="intro-section">
          <h2>Application Architecture</h2>

          <div className="architecture-flow">
            <div className="architecture-card">
              <span className="layer">Frontend</span>
              <strong>React + Vite</strong>
              <p>User interface and client-side application.</p>
            </div>

            <div className="flow-arrow">→</div>

            <div className="architecture-card">
              <span className="layer">Backend</span>
              <strong>Python + FastAPI</strong>
              <p>Application API and business logic.</p>
            </div>

            <div className="flow-arrow">→</div>

            <div className="architecture-card">
              <span className="layer">Database</span>
              <strong>PostgreSQL</strong>
              <p>Persistent application data.</p>
            </div>
          </div>
        </section>

        <section className="status-section">
          <h2>Current Development Stage</h2>

          <div className="status-card">
            <span className="status-indicator"></span>
            <div>
              <strong>Frontend Initialized</strong>
              <p>
                The React + Vite frontend is running and connected to the
                FastAPI backend through an HTTP API request.
              </p>
            </div>
          </div>

          <div className="status-card">
            <span className="status-indicator"></span>
            <div>
              <strong>Backend Health</strong>
              <p>
                Status: {backendStatus}
                {backendHealthy ? ' ✓' : ''}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
