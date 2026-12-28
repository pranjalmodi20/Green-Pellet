import React, { Suspense } from 'react';
import { Outlet, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { adminRoutes, publicRoutes } from './routes/siteRoutes';

function RoutePage({ entry }) {
  const Page = entry.Component || entry.Lazy;
  return <Page />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Suspense fallback={null}><Outlet /></Suspense>}>
        {adminRoutes.map(entry => (
          <Route key={entry.path} path={entry.path} element={<RoutePage entry={entry} />} />
        ))}
      </Route>
      <Route element={<Layout><Suspense fallback={null}><Outlet /></Suspense></Layout>}>
        {publicRoutes.map(entry => (
          <Route key={entry.path} path={entry.path} element={<RoutePage entry={entry} />} />
        ))}
        <Route path="*" element={null} />
      </Route>
    </Routes>
  );
}
