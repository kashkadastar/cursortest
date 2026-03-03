import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiMessage, setApiMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        setLoading(true)
        setError('')
        const res = await fetch('http://localhost:8000/api/hello')
        if (!res.ok) {
          throw new Error(`API error: ${res.status}`)
        }
        const data = await res.json()
        setApiMessage(data.message ?? JSON.stringify(data))
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchMessage()
  }, [])

  return (
    <div className="App">
      <h1>Laravel + React + MySQL Starter</h1>

      <section>
        <h2>Backend API check</h2>
        {loading && <p>Loading from Laravel API…</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        {!loading && !error && apiMessage && (
          <p>
            Response from <code>/api/hello</code>: <strong>{apiMessage}</strong>
          </p>
        )}
      </section>

      <section>
        <h2>Next steps</h2>
        <ul>
          <li>Create your own routes in <code>backend/routes/api.php</code></li>
          <li>Call them from React via <code>fetch</code> or <code>axios</code></li>
          <li>Configure MySQL in <code>backend/.env</code> and run migrations</li>
        </ul>
      </section>
    </div>
  )
}

export default App
