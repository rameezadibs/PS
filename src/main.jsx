import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import './styles/index.css';

const rootElement = document.getElementById('root');
const appTree = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

const hasPrerenderedMarkup =
  rootElement &&
  rootElement.hasChildNodes() &&
  !rootElement.innerHTML.includes('<!--app-html-->');

if (hasPrerenderedMarkup) {
  hydrateRoot(rootElement, appTree);
} else if (rootElement) {
  createRoot(rootElement).render(appTree);
}
