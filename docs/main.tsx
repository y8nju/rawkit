import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '../src/index.js';
import { App } from './App.js';
import '../src/styles/index.css';
import './docs.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="brutalist">
      <App />
    </ThemeProvider>
  </StrictMode>
);
