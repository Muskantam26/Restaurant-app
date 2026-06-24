import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, Send, Check } from 'lucide-react';
import { useSelector } from 'react-redux';

export default function Reviews() {
  const darkMode = useSelector((state) => state.theme.darkMode);

  const [testimonials, setTestimonials] = useState([
    {
      name: 'Lady Victoria Sterling',
      role: 'Food Critic, Gourmet International',
      text: 'L\'Étoile delivers an unparalleled gastronomic adventure. The Wagyu Ribeye is a masterpiece, and the 3D visual design of their signature dessert is matched only by its incredible flavor.',
      rating: 5
    },
    {
      name: 'Chef Marcus Vance',
      role: 'Michelin Star Chef',
      text: 'A spectacular blend of contemporary culinary arts and luxury ambience. The attention to detail in their presentation, ingredients sourcing, and hospitality sets a new benchmark.',
      rating: 5
    },
    {
      name: 'Elena Rostova',
      role: 'Frequent Connoisseur',
      text: 'The booking process is seamless, the atmosphere is mesmerizingly elegant, and the Truffle Burrata Salad is absolute perfection. My favorite dining spot in the city.',
      rating: 5
    }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    text: '',
    rating: 5
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRatingSelect = (rating) => {
    setFormData((prev) => ({ ...prev, rating }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.text) {
      alert("Please fill in your name and review message.");
      return;
    }
    
    // Add to local testimonials list
    setTestimonials((prev) => [
      {
        name: formData.name,
        role: formData.role || 'Gourmet Patron',
        text: formData.text,
        rating: formData.rating
      },
      ...prev
    ]);

    setFormSubmitted(true);
    setFormData({
      name: '',
      role: '',
      text: '',
      rating: 5
    });

    setTimeout(() => {
      setFormSubmitted(false);
    }, 4000);
  };

  return (
    <div className={`pt-32 pb-24 min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-obsidian-950 text-white' : 'bg-white text-obsidian-950'
    }`}>
      <div className="max-w-4xl mx-auto px-6 space-y-16">
        
        {/* Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 max-w-2xl mx-auto"
        >
          <span className="text-gold-500 tracking-[0.2em] uppercase text-xs font-semibold">Connoisseur Reviews</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-wide">Guest Testimonials</h1>
          <div className="h-[1.5px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Review list */}
        <div className="space-y-6">
          {testimonials.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.4) }}
              className={`p-8 rounded-xl border shadow-xl text-left ${
                darkMode ? 'bg-obsidian-905 border-gold-500/10' : 'bg-gold-50/5 border-gold-500/20'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-serif text-base font-bold tracking-wide">{review.name}</h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono mt-0.5">{review.role}</p>
                </div>
                <div className="flex gap-1 text-gold-500">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      fill={i < review.rating ? 'currentColor' : 'none'} 
                      stroke="currentColor"
                    />
                  ))}
                </div>
              </div>
              <p className={`font-serif italic text-sm md:text-base leading-relaxed ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                "{review.text}"
              </p>
            </motion.div>
          ))}
        </div>

        {/* Submit Review Form */}
        <div className={`p-8 md:p-10 rounded-xl border shadow-2xl text-left space-y-6 ${
          darkMode ? 'glass-dark' : 'glass-light'
        }`}>
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-bold flex items-center gap-2">
              <Sparkles size={20} className="text-gold-500" /> Share Your Experience
            </h3>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Your feedback fuels our culinary pursuit. Let us know how your evening was.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gold-500 font-semibold font-mono">Your Name</label>
                <input
                  type="text"
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="E.g., Johnathan Doe"
                  className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                    darkMode
                      ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                      : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                  }`}
                />
              </div>

              {/* Role */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gold-500 font-semibold font-mono">Designation / Role (Optional)</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  placeholder="E.g., Food Critic / Gourmet Patron"
                  className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                    darkMode
                      ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                      : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                  }`}
                />
              </div>
            </div>

            {/* Rating Selector */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gold-500 font-semibold font-mono block">Your Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleRatingSelect(star)}
                    className="p-1 text-gold-500 hover:scale-110 transition-transform"
                  >
                    <Star 
                      size={24} 
                      fill={star <= formData.rating ? 'currentColor' : 'none'} 
                      stroke="currentColor" 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Review Text */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gold-500 font-semibold font-mono">Your Experience</label>
              <textarea
                required
                name="text"
                rows="4"
                value={formData.text}
                onChange={handleInputChange}
                placeholder="Share details of the tastes, lighting, and hospitality..."
                className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                  darkMode
                    ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                    : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                }`}
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={formSubmitted}
              className={`w-full py-3.5 flex items-center justify-center gap-2 font-serif text-xs tracking-widest uppercase rounded shadow transition-all duration-300 ${
                formSubmitted
                  ? 'bg-emerald-600 text-white border-transparent'
                  : 'bg-gradient-to-r from-gold-600 to-gold-500 text-white hover:from-gold-500 hover:to-gold-400'
              }`}
            >
              {formSubmitted ? (
                <>
                  <Check size={14} /> Review Shared Successfully
                </>
              ) : (
                <>
                  <Send size={14} /> Send Review
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
