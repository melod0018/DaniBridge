import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { OrientationOverlay } from './components/OrientationOverlay';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <OrientationOverlay />
  </React.StrictMode>
);
