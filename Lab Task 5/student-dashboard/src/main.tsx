import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './App.css'
import ThemeProvider from "./context/ThemeContext"
import StudentProvider from "./context/StudentContext"


createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <StudentProvider>
      <App />
    </StudentProvider>
  </ThemeProvider>
)

