import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
// index.js or App.js
import posthog from 'posthog-js';

// Replace with your actual API key and instance address (for self-hosted)
posthog.init('phc_tzQ7vfDXudhxG4e2RHUKAeEPOmVHwLaN8Gxn0SQ5uEU', {
  api_host: 'https://app.posthog.com', // or your self-hosted URL
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
