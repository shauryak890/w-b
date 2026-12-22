import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';

// Netlify serves /page/ with the same pre-rendered file as /page. Drop the trailing
// slash from the address bar (no redirect, no reload) so the app renders exactly
// what was pre-rendered; otherwise active-link styling would differ and React
// would have to re-render the page.
const { pathname, search, hash } = window.location;
if (pathname.length > 1 && pathname.endsWith('/')) {
  window.history.replaceState(window.history.state, '', pathname.replace(/\/+$/, '') + search + hash);
}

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
