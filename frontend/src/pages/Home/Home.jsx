import React, { useEffect, useRef } from 'react';
import HeroSection from './sections/HeroSection';
import CrisisSection from './sections/CrisisSection';
import ProcessTimeline from './sections/ProcessTimeline';
import ProductShowcase from './sections/ProductShowcase';
import IndustriesGrid from './sections/IndustriesGrid';
import TestimonialsCarousel from './sections/TestimonialsCarousel';
import FullScreenCTA from './sections/FullScreenCTA';
import usePublicData from '../../hooks/usePublicData';

const formatMetrics = (data) => {
  if (!data) return { tonsProcessed: '1.2M+', co2Offset: '450K' };
  const tons = data.tonsProcessed >= 1000000
    ? `${(data.tonsProcessed / 1000000).toFixed(1)}M+`
    : data.tonsProcessed >= 1000
      ? `${(data.tonsProcessed / 1000).toFixed(0)}K`
      : String(data.tonsProcessed);
  const co2 = data.co2Offset >= 1000000
    ? `${(data.co2Offset / 1000000).toFixed(1)}M`
    : data.co2Offset >= 1000
      ? `${(data.co2Offset / 1000).toFixed(0)}K`
      : String(data.co2Offset);
  return { tonsProcessed: tons, co2Offset: co2 };
};


const Home = () => {
  const { data: homeConfig } = usePublicData('/home/config');
  const { data: metrics } = usePublicData('/home/metrics');
  const { data: products } = usePublicData('/products');
  const { data: industries } = usePublicData('/industries');
  const { data: testimonials } = usePublicData('/testimonials');
  const page = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.remove('opacity-0', 'translate-y-10');
        observer.unobserve(target);
      });
    }, { threshold: 0.1 });

    page.current.querySelectorAll('section').forEach(section => {
      // Content already visible above the fold should paint on the first frame.
      if (section.getBoundingClientRect().top < window.innerHeight) return;
      section.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      page.current?.querySelectorAll('section').forEach(section => {
        section.classList.remove('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
      });
    };
  }, []);

  return (
    <div className="w-full" ref={page}>

      {/* 1. Hero Landing Block */}
      <HeroSection config={homeConfig} metrics={formatMetrics(metrics)} />

      {/* 2. Crisis & Problem Statement */}
      <CrisisSection config={homeConfig} />

      {/* 3. Refinement Timeline (static process steps) */}
      <ProcessTimeline />

      {/* 4. Dark Products Grid Showcase */}
      <ProductShowcase products={products} />

      {/* 5. Bento Industries Reach */}
      <IndustriesGrid industries={industries} />

      {/* 6. Testimonial Endorsements */}
      <TestimonialsCarousel testimonials={testimonials} />

      {/* 7. Parallax Conversion Block */}
      <FullScreenCTA config={homeConfig} />
    </div>
  );
};

export default Home;