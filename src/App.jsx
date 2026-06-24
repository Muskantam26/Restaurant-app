import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import FloatingBtn from './components/FloatingBtn';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Gallery from './pages/Gallery';
import Reviews from './pages/Reviews';
import BookTable from './pages/BookTable';
import Contact from './pages/Contact';

// Scroll reset handler for page transitions
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <Router>
      <ScrollToTop />
      
      {/* Premium Custom Cursor */}
      <CustomCursor />

      {/* Brand Intro Loader */}
      <Loader isFinished={() => setLoading(false)} />

      {/* Main App Layout */}
      {!loading && (
        <div className="animate-fade-in flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/book" element={<BookTable />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <FloatingBtn />
          <Footer />
        </div>
      )}
    </Router>
  );
}
