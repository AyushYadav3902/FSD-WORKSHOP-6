import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import UserSignup from './Component/usersignup.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserSignup />
  </StrictMode>
)