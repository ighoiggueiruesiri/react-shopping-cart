import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import ShoppingCartProvider from './context/index.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename="/exv_shop">
    <ShoppingCartProvider>
      <App />
    </ShoppingCartProvider>
  </BrowserRouter>,
)
