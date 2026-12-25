import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter/index.css';
import './styles.css';
import './home.css';
import './pages.css';
import App from './App';

const basePrefix = import.meta.env.BASE_URL.replace(/\/+$/, '');
const currentPath = location.pathname.startsWith(basePrefix)
  ? location.pathname.slice(basePrefix.length).replace(/\/+$/, '') || '/'
  : location.pathname.replace(/\/+$/, '') || '/';
const root = document.getElementById('root');
const app = <React.StrictMode><App /></React.StrictMode>;
if (root.firstElementChild && root.dataset.path === currentPath) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}

