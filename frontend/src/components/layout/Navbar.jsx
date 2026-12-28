import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import RouteLink from './RouteLink';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const linkClass = (path) =>
    pathname === path
      ? 'font-body-md text-body-md text-primary dark:text-primary-fixed border-b-2 border-tertiary-container pb-1 hover:text-primary transition-colors duration-300'
      : 'font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant/80 hover:text-primary transition-colors duration-300';

  const mobileLinkClass = (path) =>
    pathname === path
      ? 'font-body-md text-lg py-2 border-b border-outline-variant/10 text-primary font-bold pl-2 border-l-2 border-tertiary-container'
      : 'font-body-md text-lg py-2 border-b border-outline-variant/10 text-on-surface-variant hover:text-primary';

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface/80 backdrop-blur-xl border-b border-white/10 shadow-sm">
        <div className="flex justify-between items-center max-w-container-max-width mx-auto px-grid-margin-desktop py-6">
          <RouteLink to="/" className="flex items-center space-x-3 font-headline-lg text-[21px] md:text-[42px] text-primary dark:text-primary-fixed tracking-tighter">
            <img src="/images/logo.webp" width="131" height="144" alt="Green Pellets India Logo" className="h-12 w-auto" />
            <span>Green Pellets India</span>
          </RouteLink>
          <div className="hidden md:flex space-x-8">
            <RouteLink className={linkClass('/')} to="/">Home</RouteLink>
            <RouteLink className={linkClass('/about')} to="/about">About Us</RouteLink>
            <RouteLink className={linkClass('/why-biomass')} to="/why-biomass">Why Biomass</RouteLink>
            <RouteLink className={linkClass('/products')} to="/products">Our Products</RouteLink>
            <RouteLink className={linkClass('/industries')} to="/industries">Industries</RouteLink>
            <RouteLink className={linkClass('/blogs')} to="/blogs">Blogs</RouteLink>
            <RouteLink className={linkClass('/contact')} to="/contact">Contact</RouteLink>
          </div>

          <div className="flex items-center space-x-4">
            <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-caps text-label-caps scale-95 active:opacity-80 transition-transform uppercase">Call Now</button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center p-2 text-primary focus:outline-none"
            >
              <span className="material-symbols-outlined text-3xl">{mobileMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[80px] bg-surface/95 backdrop-blur-xl border-b border-outline-variant/30 shadow-2xl z-40 md:hidden p-6">
          <div className="flex flex-col space-y-4">
            <RouteLink onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/')} to="/">Home</RouteLink>
            <RouteLink onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/about')} to="/about">About Us</RouteLink>
            <RouteLink onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/why-biomass')} to="/why-biomass">Why Biomass</RouteLink>
            <RouteLink onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/products')} to="/products">Our Products</RouteLink>
            <RouteLink onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/industries')} to="/industries">Industries</RouteLink>
            <RouteLink onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/blogs')} to="/blogs">Blogs</RouteLink>
            <RouteLink onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass('/contact')} to="/contact">Contact</RouteLink>
            <button className="w-full bg-primary text-on-primary py-4 rounded-full font-label-caps text-label-caps tracking-wider transition-all uppercase mt-4">
              Call Now
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
