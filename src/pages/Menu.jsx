import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, CheckCircle, Flame, Sparkles } from 'lucide-react';
import Canvas3D from '../components/Canvas3D';
import ChefSpecial from '../components/3d/ChefSpecial';
import { addItemToCart } from '../features/cartSlice';

const MENU_CATEGORIES = ['Starters', 'Main Course', 'Pizza', 'Burgers', 'Desserts', 'Drinks'];

const MENU_ITEMS = [
  // Starters
  {
    id: 's1',
    name: 'Truffle Burrata Salad',
    description: 'Fresh organic burrata, heirloom tomatoes, wild rocket, drizzled with white truffle oil & aged Modena balsamic glaze.',
    price: 850,
    category: 'Starters',
    tags: ['Chef Signature', 'Cold Starter'],
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's2',
    name: 'Seared Hokkaido Scallops',
    description: 'Pan-seared hand-dived scallops, parsnip velvety purée, crispy pancetta & micro herbs.',
    price: 1100,
    category: 'Starters',
    tags: ['Award Winning', 'Warm Starter'],
    image: 'https://images.unsplash.com/photo-1532636875304-0c8fe119ab9e?auto=format&fit=crop&w=800&q=80'
  },
  // Main Course
  {
    id: 'm1',
    name: 'A5 Wagyu Beef Ribeye',
    description: 'A5 grade Wagyu ribeye steak (250g) served with smoked truffle purée, charred asparagus & red wine reduction.',
    price: 3400,
    category: 'Main Course',
    tags: ['A5 Grade', 'Chef Signature'],
    image: 'https://images.unsplash.com/photo-1606410701594-a47672228851?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'm2',
    name: 'Saffron Atlantic Salmon Fillet',
    description: 'Pan-roasted Atlantic salmon fillet, saffron risotto, baby bok choy, citrus beurre blanc.',
    price: 1850,
    category: 'Main Course',
    tags: ['Sea Fresh', 'Gluten Free'],
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80'
  },
  // Pizza
  {
    id: 'p1',
    name: 'La Pizza Dorée',
    description: 'Artisan sourdough pizza, San Marzano marinara, fresh buffalo mozzarella, edible 24k gold leaf & fresh basil.',
    price: 1600,
    category: 'Pizza',
    tags: ['24k Gold Leaf', 'Sourdough'],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'
  },
  // Burgers
  {
    id: 'b1',
    name: 'Le Burger Royal',
    description: 'Dry-aged Prime Angus beef, melted truffle cheddar, pan-seared foie gras, caramelized onions, brioche bun.',
    price: 1450,
    category: 'Burgers',
    tags: ['Truffle Cheddar', 'Angus Beef'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80'
  },
  // Desserts
  {
    id: 'd1',
    name: 'L\'Étoile Chocolate Dome',
    description: 'Decadent dark chocolate sphere, raspberry coulis core, served with pouring hot chocolate sauce.',
    price: 750,
    category: 'Desserts',
    tags: ['Signature Dessert', 'Flambé'],
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80'
  },
  // Drinks
  {
    id: 'dr1',
    name: 'Vintner Reserve Red Wine',
    description: 'A glass of premium, oak-barrel aged French Cabernet Sauvignon (vintage 2018).',
    price: 950,
    category: 'Drinks',
    tags: ['Vintage 2018', 'Sommelier Choice'],
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80'
  }
];

export default function Menu() {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.theme.darkMode);

  const [activeCategory, setActiveCategory] = useState('Starters');
  const [addedItems, setAddedItems] = useState({});
  const [specialModel, setSpecialModel] = useState('burger');
  const [lightColor, setLightColor] = useState('#c5a880');

  const handleAddToCartWithFeedback = (item) => {
    dispatch(addItemToCart(item));
    setAddedItems((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [item.id]: false }));
    }, 1850);
  };

  return (
    <div className={`pt-32 pb-24 min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-obsidian-950 text-white' : 'bg-white text-obsidian-950'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        
        {/* Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 max-w-2xl mx-auto"
        >
          <span className="text-gold-500 tracking-[0.2em] uppercase text-xs font-semibold">Our Culinary Creations</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-wide">The Dining Menu</h1>
          <div className="h-[1.5px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6" />
        </motion.div>

        {/* 3D Showcase Panel Embedded */}
        <div className={`p-8 rounded-2xl border ${
          darkMode ? 'bg-obsidian-900/40 border-gold-500/10' : 'bg-gold-50/15 border-gold-500/15'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* 3D Canvas */}
            <div className="relative rounded-xl border border-gold-500/10 overflow-hidden h-[360px] md:h-[420px] shadow-2xl bg-black/10">
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold-500/30" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold-500/30" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold-500/30" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold-500/30" />

              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 text-[9px] uppercase tracking-widest text-gold-500 font-mono">
                <Flame size={12} className="text-burgundy-500 animate-pulse" /> Drag To Rotate 3D Model
              </div>

              <div className="absolute bottom-4 left-4 z-10 flex gap-2">
                <button 
                  onClick={() => setLightColor('#c5a880')}
                  className={`w-6 h-6 rounded-full border border-white/20 transition-all ${lightColor === '#c5a880' ? 'ring-2 ring-gold-500 scale-110 shadow-lg' : ''}`}
                  style={{ backgroundColor: '#c5a880' }}
                  title="Warm Gold"
                />
                <button 
                  onClick={() => setLightColor('#9e203f')}
                  className={`w-6 h-6 rounded-full border border-white/20 transition-all ${lightColor === '#9e203f' ? 'ring-2 ring-gold-500 scale-110 shadow-lg' : ''}`}
                  style={{ backgroundColor: '#9e203f' }}
                  title="Burgundy Ambient"
                />
              </div>

              <Canvas3D>
                <spotLight position={[-2, 4, 3]} intensity={3} color={lightColor} />
                <ChefSpecial type={specialModel} />
              </Canvas3D>
            </div>

            {/* Details */}
            <div className="text-left space-y-6">
              <div className="space-y-2">
                <span className="text-gold-500 tracking-[0.2em] uppercase text-[10px] font-semibold">Chef's Signature 3D Showcase</span>
                <h2 className="font-serif text-3xl font-bold">Interactive Specials</h2>
              </div>
              
              <div className="flex gap-4 border-b border-gold-500/10 pb-6">
                <button
                  onClick={() => setSpecialModel('burger')}
                  className={`flex-1 py-3 border rounded text-left px-5 transition-all duration-300 ${
                    specialModel === 'burger'
                      ? 'border-gold-500 bg-gold-500/5 text-gold-500'
                      : darkMode
                        ? 'border-white/10 hover:border-white/30 text-white/70'
                        : 'border-obsidian-950/10 hover:border-obsidian-950/30 text-obsidian-800'
                  }`}
                >
                  <h3 className="font-serif text-sm font-semibold">Le Burger Royal</h3>
                  <p className="text-[10px] text-gray-500 mt-0.5">Angus beef & foie gras</p>
                </button>
                <button
                  onClick={() => setSpecialModel('pizza')}
                  className={`flex-1 py-3 border rounded text-left px-5 transition-all duration-300 ${
                    specialModel === 'pizza'
                      ? 'border-gold-500 bg-gold-500/5 text-gold-500'
                      : darkMode
                        ? 'border-white/10 hover:border-white/30 text-white/70'
                        : 'border-obsidian-950/10 hover:border-obsidian-950/30 text-obsidian-800'
                  }`}
                >
                  <h3 className="font-serif text-sm font-semibold">La Pizza Dorée</h3>
                  <p className="text-[10px] text-gray-500 mt-0.5">edible 24k gold leaf</p>
                </button>
              </div>

              <div className="space-y-4 pt-1">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-serif text-xl font-bold">
                    {specialModel === 'burger' ? 'Le Burger Royal' : 'La Pizza Dorée'}
                  </h4>
                  <span className="font-serif text-lg font-bold text-gold-500">
                    {specialModel === 'burger' ? '₹1,450' : '₹1,600'}
                  </span>
                </div>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {specialModel === 'burger' 
                    ? 'Our signature dry-aged beef patty layered with duck foie gras, melted black truffle aged cheddar cheese, slowly caramelized balsamic sweet onions, encased in a house-baked toasted brioche bun.'
                    : 'Artisan hand-stretched 48-hour sourdough base, San Marzano marinara, fresh buffalo mozzarella, topped with hand-laid microbasil leaves and elegant edible 24-karat gold flakes.'}
                </p>
                
                <button
                  onClick={() => {
                    const item = specialModel === 'burger' 
                      ? { id: 'b1', name: 'Le Burger Royal', price: 1450, category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' }
                      : { id: 'p1', name: 'La Pizza Dorée', price: 1600, category: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80' };
                    handleAddToCartWithFeedback(item);
                  }}
                  className="px-6 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-serif text-[10px] tracking-widest uppercase rounded shadow hover:from-gold-500 hover:to-gold-400 transition-all duration-300"
                >
                  Order This Dish
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 pt-8">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded text-xs md:text-sm font-serif tracking-widest uppercase transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-white shadow-md scale-105'
                  : darkMode
                    ? 'border border-gold-500/10 text-white/70 hover:border-gold-500/40 hover:text-white'
                    : 'border border-gold-500/20 text-obsidian-800 hover:border-gold-500 hover:text-obsidian-950'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cards Grid with Staggered entry */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {MENU_ITEMS.filter((item) => item.category === activeCategory).map((item, index) => {
              const isAdded = addedItems[item.id];
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                  className={`flex flex-col rounded-xl overflow-hidden border transition-all duration-300 group hover:shadow-2xl hover:shadow-gold-500/5 relative ${
                    darkMode
                      ? 'bg-obsidian-950/40 border-gold-500/10 hover:border-gold-500/30'
                      : 'bg-white border-gold-500/15 hover:border-gold-500/40'
                  }`}
                >
                  <div className="absolute inset-0 border border-transparent group-hover:border-gold-500/30 transition-colors duration-500 rounded-xl pointer-events-none z-20" />

                  {/* Food Image Container */}
                  <div className="relative h-60 overflow-hidden bg-obsidian-900">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-75 group-hover:opacity-85 transition-opacity" />
                    
                    {/* Category Tag */}
                    <span className="absolute top-4 left-4 bg-burgundy-900/90 border border-gold-500/30 text-white text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 rounded">
                      {item.category}
                    </span>

                    {/* Gourmet Badges */}
                    {item.tags && (
                      <div className="absolute bottom-4 left-4 flex gap-1.5 flex-wrap">
                        {item.tags.map((tag) => (
                          <span key={tag} className="bg-gold-500/15 border border-gold-500/30 backdrop-blur-md text-gold-300 text-[8px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full flex items-center gap-1">
                            <span className="h-1 w-1 rounded-full bg-gold-400 animate-ping" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Info and price */}
                  <div className="p-6 flex-1 flex flex-col justify-between text-left space-y-4 relative">
                    <div className="space-y-2">
                      <div className="flex justify-between items-baseline gap-2">
                        <h3 className="font-serif text-base font-semibold tracking-wide group-hover:text-gold-400 transition-colors">
                          {item.name}
                        </h3>
                        <span className="font-serif text-sm font-bold text-gold-500">
                          ₹{item.price.toLocaleString()}
                        </span>
                      </div>
                      <p className={`text-[11px] leading-relaxed line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {item.description}
                      </p>
                    </div>

                    <button
                      onClick={() => handleAddToCartWithFeedback(item)}
                      className={`w-full py-2.5 flex items-center justify-center gap-2 border font-serif text-xs tracking-widest uppercase transition-all duration-300 rounded shadow-md ${
                        isAdded
                          ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 border-transparent text-white scale-98 shadow-emerald-500/10'
                          : 'border-gold-500/30 text-gold-500 group-hover:bg-gradient-to-r group-hover:from-gold-600 group-hover:to-gold-500 group-hover:text-white group-hover:border-transparent'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <CheckCircle size={14} className="animate-bounce" /> Added to Selection
                        </>
                      ) : (
                        <>
                          <ShoppingCart size={14} /> Add to Selection
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
}
