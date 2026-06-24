import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toggleTheme } from '../features/themeSlice';
import { addItemToCart, removeItemFromCart, clearCart } from '../features/cartSlice';
import { Menu, X, ShoppingBag, Sun, Moon, Trash2, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Menu', href: '/menu' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Reservation', href: '/book' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.theme.darkMode);
  const { items: cartItems, totalQuantity, totalAmount } = useSelector((state) => state.cart);

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll for header background opacity and progress bar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update HTML body theme class
  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  }, [darkMode]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? darkMode
              ? 'glass-dark py-4 shadow-xl border-b border-gold-500/10'
              : 'glass-light py-4 shadow-md border-b border-gold-500/20'
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        {/* Scroll Progress Bar */}
        <div 
          className="absolute bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 transition-all duration-75 shadow-lg shadow-gold-500/30"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Branding */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 font-serif"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/40">
              <span className="text-xl font-bold text-gold-500">É</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-[0.2em] uppercase text-gold-200">
                L'Étoile
              </span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-gold-500/80">
                Haute Cuisine
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Link Tags */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm tracking-widest uppercase transition-colors duration-200 ${
                  darkMode 
                    ? 'text-white/70 hover:text-gold-400' 
                    : 'text-obsidian-800 hover:text-gold-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => dispatch(toggleTheme())}
              className={`p-2 rounded-full border transition-all duration-200 ${
                darkMode
                  ? 'border-gold-500/20 hover:bg-white/5 text-gold-400'
                  : 'border-gold-500/40 hover:bg-gold-500/10 text-gold-600'
              }`}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Shopping Cart Trigger */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-full border border-gold-500/20 hover:bg-gold-500/10 text-gold-400 transition-all duration-200"
              aria-label="View Cart"
            >
              <ShoppingBag size={18} />
              {totalQuantity > 0 && (
                <span className="absolute -top-1 -right-1 bg-burgundy-600 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center animate-bounce">
                  {totalQuantity}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gold-400 hover:bg-gold-500/10 rounded-full"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed inset-x-0 top-[72px] z-30 lg:hidden shadow-2xl p-6 border-b border-gold-500/20 ${
              darkMode ? 'glass-dark' : 'glass-light'
            }`}
          >
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base tracking-widest uppercase font-medium py-2 ${
                    darkMode ? 'text-white/80 hover:text-gold-400' : 'text-obsidian-800 hover:text-gold-600'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black z-50 pointer-events-auto"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', ease: [0.25, 1, 0.5, 1], duration: 0.4 }}
              className={`fixed top-0 right-0 bottom-0 w-full sm:w-[420px] z-[51] shadow-2xl flex flex-col ${
                darkMode ? 'bg-obsidian-900 border-l border-gold-500/10 text-white' : 'bg-white border-l border-gold-500/20 text-obsidian-950'
              }`}
            >
              {/* Header */}
              <div className="p-6 border-b border-gold-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="text-gold-500" size={22} />
                  <h2 className="font-serif text-lg font-semibold tracking-wider uppercase">Your Order</h2>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-1 rounded-full hover:bg-gold-500/10 text-gold-500 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <ShoppingBag size={48} className="text-gold-500/30" />
                    <p className={`font-serif text-sm tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Your gourmet selections will appear here
                    </p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.id}
                      className={`flex gap-4 p-3 rounded-lg border transition-all ${
                        darkMode ? 'bg-obsidian-950/60 border-gold-500/5' : 'bg-gray-50 border-gold-500/10'
                      }`}
                    >
                      {/* Dish Thumbnail */}
                      <div className="h-20 w-20 rounded bg-obsidian-800 overflow-hidden flex items-center justify-center border border-gold-500/10">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                        ) : (
                          <span className="font-serif text-2xl text-gold-500">É</span>
                        )}
                      </div>

                      {/* Info & Quantity controls */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <h3 className="font-serif text-sm font-semibold tracking-wide">{item.name}</h3>
                          <button
                            onClick={() => dispatch(removeItemFromCart(item.id))}
                            className="text-burgundy-500 hover:text-burgundy-700 p-0.5"
                            aria-label="Remove Item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <div className="flex justify-between items-center mt-2">
                          {/* Selector */}
                          <div className="flex items-center border border-gold-500/30 rounded overflow-hidden">
                            <button
                              onClick={() => dispatch(removeItemFromCart(item.id))}
                              className="px-2 py-1 hover:bg-gold-500/10 text-gold-500 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => dispatch(addItemToCart(item))}
                              className="px-2 py-1 hover:bg-gold-500/10 text-gold-500 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          {/* Price */}
                          <span className="font-serif text-sm font-semibold text-gold-500">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Total & Checkout */}
              {cartItems.length > 0 && (
                <div className={`p-6 border-t border-gold-500/20 space-y-4 ${darkMode ? 'bg-obsidian-950/40' : 'bg-gray-50/80'}`}>
                  <div className="flex justify-between items-center">
                    <span className="text-sm tracking-widest uppercase">Subtotal</span>
                    <span className="font-serif text-lg font-bold text-gold-500">
                      ₹{totalAmount.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      alert('Thank you for your order! In a real scenario, this would initiate a checkout.');
                      dispatch(clearCart());
                      setCartOpen(false);
                    }}
                    className="w-full py-3 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-serif text-sm font-semibold tracking-[0.2em] uppercase rounded shadow-lg hover:from-gold-500 hover:to-gold-400 transition-all duration-300 hover:shadow-gold-500/20"
                  >
                    Place Culinary Order
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
