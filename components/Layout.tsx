import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { cart, user, logout } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const isActive = (path: string) => location.pathname === path ? "text-brand-accent" : "text-white hover:text-brand-accent";

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Skip Link for Accessibility */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-brand-accent focus:text-brand-black focus:font-bold">
        Skip to main content
      </a>

      <nav className="bg-brand-black sticky top-0 z-50 text-white" role="navigation" aria-label="Main Navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="font-display font-bold text-3xl tracking-tighter italic focus:outline-none focus:text-brand-accent">
                WALKIN<span className="text-brand-accent">.</span>
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className={`font-display font-bold uppercase tracking-wide text-sm focus:outline-none focus:underline ${isActive('/')}`}>Home</Link>
              <Link to="/shop" className={`font-display font-bold uppercase tracking-wide text-sm focus:outline-none focus:underline ${isActive('/shop')}`}>Shop</Link>
              {user?.isAdmin && (
                <Link to="/admin" className={`font-display font-bold uppercase tracking-wide text-sm focus:outline-none focus:underline ${isActive('/admin')}`}>Admin</Link>
              )}
              <Link to="/contact" className={`font-display font-bold uppercase tracking-wide text-sm focus:outline-none focus:underline ${isActive('/contact')}`}>Contact</Link>
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center space-x-6">
               <Link to="/shop" aria-label="Search" className="text-gray-400 hover:text-white focus:outline-none focus:text-brand-accent">
                <i className="fas fa-search" aria-hidden="true"></i>
              </Link>
              {user ? (
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-sm font-medium hover:text-brand-accent focus:outline-none focus:text-brand-accent" aria-expanded="false" aria-haspopup="true">
                    <span>{user.name.split(' ')[0]}</span>
                    <i className="fas fa-chevron-down text-xs" aria-hidden="true"></i>
                  </button>
                  <div className="absolute right-0 w-48 bg-white text-black shadow-xl rounded-sm hidden group-hover:block pt-2 focus-within:block">
                    <div className="bg-white border border-gray-200">
                      <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 text-sm">Profile</Link>
                      <button onClick={() => { logout(); navigate('/'); }} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-600">Logout</button>
                    </div>
                  </div>
                </div>
              ) : (
                <Link to="/auth" className="text-sm font-bold uppercase hover:text-brand-accent focus:outline-none focus:text-brand-accent">Login</Link>
              )}
              
              <Link to="/cart" aria-label={`Cart, ${cartCount} items`} className="relative text-white hover:text-brand-accent transition-colors focus:outline-none focus:text-brand-accent">
                <i className="fas fa-shopping-bag text-xl" aria-hidden="true"></i>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-brand-accent text-brand-black text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Mobile Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                className="text-white p-2 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`} aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden bg-brand-dark border-t border-gray-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-white font-bold uppercase">Home</Link>
              <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-white font-bold uppercase">Shop</Link>
              {user?.isAdmin && <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-white font-bold uppercase">Admin</Link>}
              <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-white font-bold uppercase">Cart ({cartCount})</Link>
              {user ? (
                 <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-red-500 font-bold uppercase">Logout</button>
              ) : (
                 <Link to="/auth" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-white font-bold uppercase">Login</Link>
              )}
            </div>
          </div>
        )}
      </nav>

      <main id="main-content" className="flex-grow focus:outline-none" tabIndex={-1}>
        {children}
      </main>

      <footer className="bg-brand-black text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="font-display font-bold text-2xl tracking-tighter italic">WALKIN<span className="text-brand-accent">.</span></span>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Redefining street culture, one step at a time. Premium footwear for the modern mover.
            </p>
          </div>
          <div>
            <h3 className="font-display font-bold mb-4">Shop</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/shop?category=running" className="hover:text-white focus:outline-none focus:text-brand-accent">Running</Link></li>
              <li><Link to="/shop?category=lifestyle" className="hover:text-white focus:outline-none focus:text-brand-accent">Lifestyle</Link></li>
              <li><Link to="/shop?category=basketball" className="hover:text-white focus:outline-none focus:text-brand-accent">Basketball</Link></li>
              <li><Link to="/shop" className="hover:text-white focus:outline-none focus:text-brand-accent">New Arrivals</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/contact" className="hover:text-white focus:outline-none focus:text-brand-accent">Contact Us</Link></li>
              <li><Link to="/profile" className="hover:text-white focus:outline-none focus:text-brand-accent">Order Status</Link></li>
              <li><span className="cursor-pointer hover:text-white" tabIndex={0}>Shipping & Returns</span></li>
              <li><span className="cursor-pointer hover:text-white" tabIndex={0}>FAQ</span></li>
            </ul>
          </div>
          <div>
             <h3 className="font-display font-bold mb-4">Stay in the loop</h3>
             <form className="flex" onSubmit={(e) => e.preventDefault()}>
               <label htmlFor="newsletter-email" className="sr-only">Email Address</label>
               <input 
                  id="newsletter-email"
                  type="email" 
                  placeholder="ENTER EMAIL" 
                  className="bg-gray-900 border-none text-white px-4 py-2 text-sm w-full focus:ring-2 focus:ring-brand-accent outline-none" 
               />
               <button type="submit" aria-label="Subscribe" className="bg-brand-accent text-brand-black px-4 font-bold text-sm hover:bg-white focus:outline-none focus:ring-2 focus:ring-white">
                 <i className="fas fa-arrow-right" aria-hidden="true"></i>
               </button>
             </form>
             <div className="flex space-x-4 mt-6">
               <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-white focus:text-brand-accent"><i className="fab fa-instagram"></i></a>
               <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-white focus:text-brand-accent"><i className="fab fa-twitter"></i></a>
               <a href="#" aria-label="TikTok" className="text-gray-400 hover:text-white focus:text-brand-accent"><i className="fab fa-tiktok"></i></a>
             </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-900 text-center text-xs text-gray-600">
          © 2024 Walkin Sneakers. All rights reserved.
        </div>
      </footer>
    </div>
  );
};