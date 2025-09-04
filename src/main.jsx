import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
<Suspense fallback={<h1>loading...</h1>}>
<BrowserRouter>
    <App />
  </BrowserRouter>

</Suspense>
)
