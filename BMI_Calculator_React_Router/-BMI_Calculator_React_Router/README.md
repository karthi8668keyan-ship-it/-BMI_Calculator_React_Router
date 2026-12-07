# Ex06 BMI Calculator
## Date: 

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
### App.css
```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: linear-gradient(135deg, #e0f2f1, #ede7f6);
  color: #263238;
}

.page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 16px;
}

.card {
  width: 100%;
  max-width: 400px;
  padding: 32px 26px 22px;
  text-align: center;
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 18px 45px rgba(38, 50, 56, 0.15);
}

h1 {
  margin: 0 0 12px;
  font-size: 26px;
}

.muted {
  margin: 8px 0 22px;
  font-size: 14px;
  color: #78909c;
}

label {
  display: block;
  margin: 16px 0 6px;
  text-align: left;
  font-size: 14px;
  font-weight: 600;
}

input {
  width: 100%;
  padding: 12px 14px;
  font-size: 16px;
  border: 2px solid #cfd8dc;
  border-radius: 12px;
  outline: none;
  transition: border-color 0.2s;
}

input:focus {
  border-color: #7c4dff;
}

.btn {
  display: inline-block;
  margin-top: 22px;
  padding: 12px 28px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  background: #7c4dff;
  border: none;
  border-radius: 12px;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
}

.btn:hover {
  background: #651fff;
}

.btn:active {
  transform: scale(0.96);
}

.error {
  margin: 14px 0 0;
  font-size: 14px;
  color: #dc2626;
}

.ring {
  display: grid;
  place-items: center;
  width: 130px;
  height: 130px;
  margin: 18px auto 10px;
  font-size: 36px;
  font-weight: 700;
  border: 8px solid;
  border-radius: 50%;
}

.status {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
}

table {
  width: 100%;
  margin-top: 10px;
  font-size: 13px;
  border-collapse: collapse;
}

td {
  padding: 6px 4px;
  border-bottom: 1px solid #eceff1;
  color: #546e7a;
}

footer {
  margin-top: 26px;
  font-size: 12px;
  color: #90a4ae;
}
```
### App.jsx
```jsx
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
```
### main.jsx
```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './App.css'

// HashRouter keeps routing working on GitHub Pages (URLs look like /#/bmi)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)
```
### index.html
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>BMI Calculator</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```


## OUTPUT

![BMI calculator form on a white rounded card against a pale blue-gray background. The heading reads Enter Your Details. Two labeled fields show Height (cm) with the placeholder e.g. 170 and Weight (kg) with the placeholder e.g. 65. A purple button reads Calculate BMI. Beneath it, the credit reads Developed by GOKUL SHARAN R | Reg No: 212223040052. The uncluttered design feels calm and welcoming.](image.png)
![BMI result on a white rounded card against a pale blue-gray background. The heading reads Your Result. A red circle highlights BMI 100.0, followed by Obese, Height: 100 cm, and Weight: 100 kg. A table lists Below 18.5 — Underweight, 18.5–24.9 — Normal weight, 25–29.9 — Overweight, and 30 and above — Obese. A purple button reads Calculate Again, and the credit reads Developed by GOKUL SHARAN R | Reg No: 212223040052. The simple layout feels calm and easy to scan.](image-1.png)

## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
