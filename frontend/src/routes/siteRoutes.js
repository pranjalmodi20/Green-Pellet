import { lazy } from 'react';
import { matchPath } from 'react-router-dom';

function route(path, file, importer) {
  let request;
  const entry = { path, file };
  entry.load = () => {
    request ??= importer().then(module => {
      entry.Component = module.default;
      return module;
    }).catch(error => {
      request = null;
      throw error;
    });
    return request;
  };
  entry.Lazy = lazy(entry.load);
  return entry;
}

export const publicRoutes = [
  route('/', 'src/pages/Home/Home.jsx', () => import('../pages/Home/Home')),
  route('/about', 'src/pages/About/About.jsx', () => import('../pages/About/About')),
  route('/why-biomass', 'src/pages/WhyBiomass/WhyBiomass.jsx', () => import('../pages/WhyBiomass/WhyBiomass')),
  route('/products', 'src/pages/Products/Products.jsx', () => import('../pages/Products/Products')),
  route('/industries', 'src/pages/Industries/Industries.jsx', () => import('../pages/Industries/Industries')),
  route('/blogs', 'src/pages/Blogs/Blogs.jsx', () => import('../pages/Blogs/Blogs')),
  route('/blogs/:slug', 'src/pages/BlogDetails/BlogDetails.jsx', () => import('../pages/BlogDetails/BlogDetails')),
  route('/contact', 'src/pages/Contact/Contact.jsx', () => import('../pages/Contact/Contact')),
];

export const adminRoutes = [
  route('/admin/about', null, () => import('../pages/Admin/AdminAbout/AboutEditor')),
  route('/admin/why-biomass', null, () => import('../pages/Admin/AdminWhyBiomass/WhyBiomassEditor')),
  route('/admin/products', null, () => import('../pages/Admin/AdminProducts/ProductEditor')),
  route('/admin/industries', null, () => import('../pages/Admin/AdminIndustries/IndustriesEditor')),
  route('/admin/blogs', null, () => import('../pages/Admin/AdminBlog/BlogEditor')),
  route('/admin/contact', null, () => import('../pages/Admin/AdminContact/ContactEditor')),
  route('/admin/contact/submissions', null, () => import('../pages/Admin/AdminContact/ContactSubmissions')),
];

export function findPublicRoute(pathname) {
  return publicRoutes.find(({ path }) => matchPath(path, pathname));
}

export function loadRoute(pathname) {
  const entry = findPublicRoute(pathname) ?? adminRoutes.find(({ path }) => matchPath(path, pathname));
  return entry?.load();
}

function canPrefetch() {
  const connection = navigator.connection;
  return !connection?.saveData && !connection?.effectiveType?.endsWith('2g');
}

export function prefetchRoute(to) {
  if (!canPrefetch()) return;
  const pathname = to.split(/[?#]/, 1)[0];
  findPublicRoute(pathname)?.load().catch(() => {});
}

export function prefetchPublicRoutesWhenIdle() {
  if (!window.requestIdleCallback || !canPrefetch() || navigator.connection?.effectiveType === '3g') return;

  const remaining = publicRoutes.filter(entry => !entry.path.includes(':') && !entry.Component);
  let cancelled = false;
  let idleCallback;

  function scheduleNext() {
    if (cancelled || !remaining.length || !canPrefetch()) return;
    idleCallback = window.requestIdleCallback(() => {
      remaining.shift().load().catch(() => {}).finally(scheduleNext);
    });
  }

  scheduleNext();
  return () => {
    cancelled = true;
    window.cancelIdleCallback(idleCallback);
  };
}
