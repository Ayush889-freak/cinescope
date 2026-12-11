import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { LibraryProvider } from './context/LibraryContext.jsx';
import './styles/app.css';
createRoot(document.getElementById('root')).render(
  <BrowserRouter><LibraryProvider><App /></LibraryProvider></BrowserRouter>
);
