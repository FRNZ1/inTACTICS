// Served from this site, so that visitors' addresses do not go to Google Fonts.
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-900.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { installImageFallback } from './lib/imageFallback.ts';
import { LanguageProvider } from './lib/i18n.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';

installImageFallback();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ErrorBoundary>
  </StrictMode>,
);
