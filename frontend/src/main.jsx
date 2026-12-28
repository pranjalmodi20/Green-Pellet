import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { findPublicRoute, loadRoute } from './routes/siteRoutes';
import './index.css';

const root = document.getElementById('root');
const pathname = window.location.pathname;
const app = <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>;

async function start() {
  const entry = findPublicRoute(pathname);
  if (entry && root.dataset.route === entry.path) {
    await loadRoute(pathname);
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
}

start().catch(error => console.error('Unable to hydrate the page:', error));
