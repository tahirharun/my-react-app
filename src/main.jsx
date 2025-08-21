import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Greatings from './Greatings.jsx'
import UserInfo from './UserInfo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Greatings name="Joan" />
     <Greatings name="Mike" />
     <UserInfo name= 'Joseph' age= {35} gender= 'male' />
  </StrictMode>,
)
