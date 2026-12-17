import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './DocsApp';
import './design-system/styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
