import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AppRoute from './Routes/AppRoute.jsx'
import { ContextProvider, FormAuth } from './context/Authcontext.jsx'


createRoot(document.getElementById('root')).render(
    <ContextProvider>
    <AppRoute />
    </ContextProvider>
 ,
)
