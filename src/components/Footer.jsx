import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Mail, Globe, Send } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Menu', href: '/menu' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Book Table', href: '/book' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  const darkMode = useSelector((state) => state.theme.darkMode);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer
      className={`border-t transition-all duration-300 ${
        darkMode
          ? 'bg-obsidian-950 border-gold-500/10 text-white'
          : 'bg-gold-50/40 border-gold-500/20 text-obsidian-950'
      }`}
    >
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Branding Column */}
        <div className="space-y-6">
          <Link
            to="/"
            className="flex items-center gap-2 font-serif inline-flex"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/40">
              <span className="text-xl font-bold text-gold-500">É</span>
            </div>
            <div className="flex flex-col leading-none text-left">
              <span className="text-lg font-bold tracking-[0.2em] uppercase text-gold-200">
                L'Étoile
              </span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-gold-500/80">
                Haute Cuisine
              </span>
            </div>
          </Link>
          <p className={`text-sm leading-relaxed text-left ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Experience gourmet excellence. A Michelin-starred culinary journey crafted with organic, local ingredients and premium hospitality.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 border border-gold-500/20 rounded-full hover:bg-gold-500/10 text-gold-500 transition-colors" aria-label="Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="p-2 border border-gold-500/20 rounded-full hover:bg-gold-500/10 text-gold-500 transition-colors" aria-label="Facebook">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" className="p-2 border border-gold-500/20 rounded-full hover:bg-gold-500/10 text-gold-500 transition-colors" aria-label="Twitter">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
            <a href="#" className="p-2 border border-gold-500/20 rounded-full hover:bg-gold-500/10 text-gold-500 transition-colors" aria-label="Website">
              <Globe size={16} />
            </a>
          </div>
        </div>

        {/* Working Hours Column */}
        <div className="space-y-6 text-left">
          <h3 className="font-serif text-base font-semibold tracking-widest uppercase text-gold-500">
            Hours of Dining
          </h3>
          <ul className={`space-y-3 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <li className="flex justify-between">
              <span>Monday - Thursday</span>
              <span className="text-gold-500">12:00 PM - 11:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Friday - Saturday</span>
              <span className="text-gold-500">11:30 AM - 11:30 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday Brunch</span>
              <span className="text-gold-500">10:00 AM - 4:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday Dinner</span>
              <span className="text-gold-500">5:30 PM - 10:30 PM</span>
            </li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-6 text-left">
          <h3 className="font-serif text-base font-semibold tracking-widest uppercase text-gold-500">
            Quick Links
          </h3>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className={`transition-colors hover:text-gold-500 ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-6 text-left">
          <h3 className="font-serif text-base font-semibold tracking-widest uppercase text-gold-500">
            The Newsletter
          </h3>
          <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Subscribe to receive updates on tasting menus, masterclasses, and chef events.
          </p>
          <form onSubmit={handleSubscribe} className="relative flex items-center">
            <input
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full py-2.5 pl-4 pr-12 rounded border text-sm font-sans focus:outline-none focus:ring-1 ${
                darkMode
                  ? 'bg-obsidian-900 border-gold-500/20 text-white focus:ring-gold-500/50'
                  : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500'
              }`}
            />
            <button
              type="submit"
              className="absolute right-2 p-1.5 rounded text-gold-500 hover:text-gold-600 transition-colors"
              aria-label="Subscribe"
            >
              <Send size={16} />
            </button>
          </form>
          {subscribed && (
            <p className="text-xs text-green-500 italic">
              Thank you! Welcome to the inner circle of L'Étoile.
            </p>
          )}
        </div>
      </div>

      {/* Bottom Rights Section */}
      <div
        className={`py-8 text-center border-t text-xs tracking-wider ${
          darkMode ? 'border-gold-500/5 text-gray-500' : 'border-gold-500/10 text-gray-400'
        }`}
      >
        <p>&copy; {new Date().getFullYear()} L'Étoile. All Rights Reserved. Crafted for Culinary Perfection.</p>
      </div>
    </footer>
  );
}
