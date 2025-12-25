import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/**
 * Marjahan's Jewelry Heritage - Entry Point
 * Optimized for Antigravity IDE
 */
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error(
    'Critical Failure: Root element not found. Check index.html mounting point.'
  );
}

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
