/*
 * main.jsx — Application Entry Point
 *
 * This is the first file executed when the app loads.
 * It mounts the <App /> component into the DOM element with id="root"
 * (defined in index.html) and enables StrictMode for development checks.
 *
 * Called from: index.html <script> tag
 * Calls: <App />
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
