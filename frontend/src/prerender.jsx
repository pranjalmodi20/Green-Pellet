import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { publicRoutes } from './routes/siteRoutes';

export const pages = publicRoutes.map(entry => ({
  ...entry,
  location: entry.path === '/blogs/:slug' ? '/blogs/article' : entry.path,
  output: entry.path === '/' ? 'index.html'
    : entry.path === '/blogs/:slug' ? 'article.html' : `${entry.path.slice(1)}.html`,
}));

export async function prerender(page) {
  await page.load();
  return renderToString(<StaticRouter location={page.location}><App /></StaticRouter>);
}
