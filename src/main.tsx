import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx'
import './index.css'
import './main.css';
import './assets/js/slick.min.js';
import './assets/js/marquee.min.js';
import './assets/js/main.js';
import './assets/js/jquery.magnific-popup.js';
import './assets/js/jquery-3.7.1.min.js';
import './assets/js/counterup.min.js';
import './assets/js/countdown.js';
import './assets/js/boostrap.bundle.min.js';
import './assets/js/apexchart.js';
import './assets/css/slick.css';
import './assets/css/magnific-popup.css';
import './assets/css/line-awesome.min.css';
import './assets/css/fontawesome-all.min.css';
import './assets/css/bootstrap.min.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
