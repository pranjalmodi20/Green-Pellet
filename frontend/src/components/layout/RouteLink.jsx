import React from 'react';
import { Link } from 'react-router-dom';
import { findPublicRoute, prefetchRoute } from '../../routes/siteRoutes';

export default function RouteLink({ to, href, ...props }) {
  const destination = to ?? href;
  if (props.download !== undefined || !destination?.startsWith('/') || !findPublicRoute(destination.split(/[?#]/, 1)[0])) {
    return <a href={destination} {...props} />;
  }

  const warmRoute = () => prefetchRoute(destination);
  return (
    <Link
      to={destination}
      {...props}
      onPointerEnter={warmRoute}
      onFocus={warmRoute}
      onTouchStart={warmRoute}
    />
  );
}
