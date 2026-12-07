import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { reloadOnceForChunkError } from './lib/lazyWithRetry';
import { initPwaRegistration } from './lib/pwa';
import './index.css';

initPwaRegistration();

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  reloadOnceForChunkError();
});

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element #root not found in document.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
