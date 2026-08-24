import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* TODO 1 (done): BrowserRouter wraps App so every component inside
        can use routing hooks/components (Routes, Link, useParams, etc.)
        and so the browser's History API is used instead of full reloads. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
