import { useState } from 'react'
import { Routes, Route, Link, useNavigate, useSearchParams } from 'react-router-dom'

// Change these to your own details
const NAME = 'GOKUL SHARAN R'
const REG_NO = '212223040052'

// BMI = weight (kg) / height (m)^2
function getCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#3b82f6' }
  if (bmi < 25) return { label: 'Normal weight', color: '#16a34a' }
  if (bmi < 30) return { label: 'Overweight', color: '#f59e0b' }
  return { label: 'Obese', color: '#dc2626' }
}

// Route "/"  - Home
function Home() {
  return (
    <>
      <h1>BMI Calculator</h1>
      <p className="muted">Find out your Body Mass Index and health category in seconds.</p>
      <Link className="btn" to="/bmi">Get Started</Link>
    </>
  )
}

// Route "/bmi" - Form page with validation
function BmiForm() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    const h = Number(height)
    const w = Number(weight)
    if (!(h >= 50 && h <= 272)) return setError('Enter a height between 50 and 272 cm.')
    if (!(w >= 5 && w <= 500)) return setError('Enter a weight between 5 and 500 kg.')
    setError('')
    navigate(`/result?h=${h}&w=${w}`) // send values to the result page via URL
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Enter Your Details</h1>

      <label>Height (cm)</label>
      <input type="number" placeholder="e.g. 170" value={height} onChange={(e) => setHeight(e.target.value)} />

      <label>Weight (kg)</label>
      <input type="number" placeholder="e.g. 65" value={weight} onChange={(e) => setWeight(e.target.value)} />

      {error && <p className="error">{error}</p>}

      <button className="btn" type="submit">Calculate BMI</button>
    </form>
  )
}

// Route "/result" - reads height & weight from the URL and shows the answer
function Result() {
  const [params] = useSearchParams()
  const h = Number(params.get('h'))
  const w = Number(params.get('w'))

  if (!(h > 0 && w > 0)) {
    return (
      <>
        <h1>No data</h1>
        <p className="error">Please enter valid height and weight first.</p>
        <Link className="btn" to="/bmi">Go to form</Link>
      </>
    )
  }

  const bmi = w / ((h / 100) * (h / 100))
  const { label, color } = getCategory(bmi)

  return (
    <>
      <h1>Your Result</h1>
      <div className="ring" style={{ borderColor: color, color }}>
        {bmi.toFixed(1)}
      </div>
      <p className="status" style={{ color }}>{label}</p>
      <p className="muted">Height: {h} cm &nbsp;|&nbsp; Weight: {w} kg</p>

      <table>
        <tbody>
          <tr><td>Below 18.5</td><td>Underweight</td></tr>
          <tr><td>18.5 – 24.9</td><td>Normal weight</td></tr>
          <tr><td>25 – 29.9</td><td>Overweight</td></tr>
          <tr><td>30 and above</td><td>Obese</td></tr>
        </tbody>
      </table>

      <Link className="btn" to="/bmi">Calculate Again</Link>
    </>
  )
}

export default function App() {
  return (
    <main className="page">
      <div className="card">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bmi" element={<BmiForm />} />
          <Route path="/result" element={<Result />} />
        </Routes>
        <footer>Developed by {NAME} | Reg No: {REG_NO}</footer>
      </div>
    </main>
  )
}
