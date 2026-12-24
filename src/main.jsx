import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import  {BrowserRouter} from 'react-router-dom'
import AuthContent from './content/AuthContent'

createRoot(document.getElementById('root')).render(
  <AuthContent>
    <BrowserRouter basename="/Library-Management-system">
      {/* <StrictMode> */}
        <App />
      {/* </StrictMode> */}
    </BrowserRouter>
  </AuthContent>
  
)
