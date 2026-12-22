import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Pages are pre-rendered to static HTML at build time (scripts/prerender.js):
// attach to that markup instead of rebuilding it.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app, {
    // Hydration mismatches are recovered from silently in production; count and
    // log them so they can be checked (window.__hydrationErrors) before a release.
    onRecoverableError(error) {
      window.__hydrationErrors = (window.__hydrationErrors || 0) + 1;
      console.error('Hydration error:', error);
    },
  });
} else {
  ReactDOM.createRoot(container).render(app);
}
