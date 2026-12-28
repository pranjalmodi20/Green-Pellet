import React, { useEffect, useRef, useState } from 'react';
import siteImage from '../../utils/siteImage';

export default function LazyBackground({ src, className }) {
  const element = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, { rootMargin: '500px' });
    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={element}
      className={className}
      style={visible && src ? { backgroundImage: `url('${siteImage(src)}')` } : undefined}
    />
  );
}
