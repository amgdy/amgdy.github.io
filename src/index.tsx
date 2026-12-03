import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
// Loaded after every component stylesheet so option 2 wins ties.
import './typography-segoe.css';

const container = document.getElementById('root') as HTMLElement;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production HTML is pre-rendered; the dev server starts with an empty root.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}

if ('modelContext' in document || 'modelContext' in navigator) {
  void import('./webmcp/profile-tools').then(({ registerProfileTools }) => registerProfileTools());
}
