import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';

import "./assets/css/global.css";
import "./assets/css/components.css";
import "./assets/css/showcase.css";



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
      <BrowserRouter basename='/'>
          <App />
      </BrowserRouter>
  </React.StrictMode>,
)
