import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.tsx';

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

export { allPaths, getSeo, notFoundSeo, renderHead, renderTitle, robotsTxt, sitemapXml, SITE_URL } from './seo';
