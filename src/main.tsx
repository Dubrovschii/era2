import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { ClientProvider } from './app/providers/ClientProvider';
import { AppRouter } from './app/providers/router';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClientProvider>
      <AppRouter />
    </ClientProvider>
  </StrictMode>,
);
