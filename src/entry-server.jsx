import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';

/**
 * Renders the application to static HTML alongside extracted Helmet SEO metadata.
 * @param {string} url
 */
export function render(url = '/') {
  const helmetContext = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  );

  const { helmet } = helmetContext;
  const head = helmet
    ? [
        helmet.title?.toString() || '',
        helmet.meta?.toString() || '',
        helmet.link?.toString() || '',
        helmet.script?.toString() || '',
      ]
        .filter(Boolean)
        .join('\n    ')
    : '';

  const htmlAttributes = helmet?.htmlAttributes?.toString() || 'lang="en"';

  return { html, head, htmlAttributes };
}
