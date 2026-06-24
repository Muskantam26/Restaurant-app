import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, CheckCircle, X, Sparkles } from 'lucide-react';
import Canvas3D from '../components/Canvas3D';
import Ingredients from '../components/3d/Ingredients';
import { createBooking, resetBookingStatus } from '../features/bookingSlice';

const getTablesForZone = (zone) => {
  switch (zone) {
    case "The Chef's Atelier":
      return [
        { id: 'Seat C-1', capacity: 1, status: 'available' },
        { id: 'Seat C-2', capacity: 1, status: 'available' },
        { id: 'Seat C-3', capacity: 1, status: 'reserved' },
        { id: 'Seat C-4', capacity: 1, status: 'available' },
        { id: 'Seat C-5', capacity: 1, status: 'reserved' },
        { id: 'Seat C-6', capacity: 1, status: 'available' },
      ];
    case "L'Observatoire":
      return [
        { id: 'VIP Suite 1', capacity: 4, status: 'available' },
        { id: 'VIP Suite 2', capacity: 2, status: 'reserved' },
        { id: 'VIP Suite 3', capacity: 6, status: 'available' },
        { id: 'VIP Suite 4', capacity: 4, status: 'available' },
      ];
    case 'Le Jardin d\'Or':
      return [
        { id: 'Terrace T-1', capacity: 2, status: 'available' },
        { id: 'Terrace T-2', capacity: 4, status: 'available' },
        { id: 'Terrace T-3', capacity: 2, status: 'reserved' },
        { id: 'Terrace T-4', capacity: 4, status: 'reserved' },
        { id: 'Terrace T-5', capacity: 2, status: 'available' },
        { id: 'Terrace T-6', capacity: 6, status: 'available' },
      ];
    case 'La Grande Salle':
    default:
      return [
        { id: 'Table 1', capacity: 2, status: 'available' },
        { id: 'Table 2', capacity: 4, status: 'reserved' },
        { id: 'Table 3', capacity: 2, status: 'available' },
        { id: 'Table 4', capacity: 6, status: 'available' },
        { id: 'Table 5', capacity: 4, status: 'reserved' },
        { id: 'Table 6', capacity: 2, status: 'available' },
      ];
  }
};

export default function BookTable() {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.theme.darkMode);
  
  const latestBooking = useSelector((state) => state.booking.latestBooking);
  const bookingSuccess = useSelector((state) => state.booking.success);

  // Seating Concierge States
  const [seatingZone, setSeatingZone] = useState('La Grande Salle');
  const [selectedTable, setSelectedTable] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('8:00 PM');
  const [customTimeActive, setCustomTimeActive] = useState(false);
  const [guestCount, setGuestCount] = useState(2);

  // Booking Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    specialRequests: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    const timeValue = customTimeActive ? formData.time : selectedTimeSlot;
    if (!timeValue) {
      alert("Please select a dining time slot.");
      return;
    }

    if (!selectedTable) {
      alert("Please select a seating table from the interactive floor plan.");
      return;
    }

    const payload = {
      ...formData,
      time: timeValue,
      guests: guestCount.toString(),
      zone: seatingZone,
      tableNumber: selectedTable,
    };

    dispatch(createBooking(payload));

    // Clear Form & Booking states
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      specialRequests: '',
    });
    setSelectedTable(null);
  };

  return (
    <div className={`pt-32 pb-24 min-h-screen relative overflow-hidden transition-colors duration-300 ${
      darkMode ? 'bg-obsidian-950 text-white' : 'bg-white text-obsidian-950'
    }`}>
      {/* 3D background components floating */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <Canvas3D showControls={false}>
          <Ingredients count={15} />
        </Canvas3D>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 max-w-2xl mx-auto"
        >
          <span className="text-gold-500 tracking-[0.2em] uppercase text-xs font-semibold animate-pulse">Reservations Concierge</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-wide">Secure Your Table</h1>
          <div className="h-[1.5px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Form container */}
        <motion.form
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          onSubmit={handleBookingSubmit}
          className={`p-8 md:p-12 rounded-xl text-left border shadow-2xl space-y-6 ${
            darkMode ? 'glass-dark' : 'glass-light'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Full name */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gold-500 font-semibold font-mono">Full Name</label>
              <input
                type="text"
                required
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="E.g., John Doe"
                className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                  darkMode
                    ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                    : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                }`}
              />
            </div>

            {/* Email address */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gold-500 font-semibold font-mono">Email Address</label>
              <input
                type="email"
                required
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="john@example.com"
                className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                  darkMode
                    ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                    : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                }`}
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gold-500 font-semibold font-mono">Phone Number</label>
              <input
                type="tel"
                required
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+91 9876543210"
                className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                  darkMode
                    ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                    : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                }`}
              />
            </div>

            {/* Select Date */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gold-500 font-semibold font-mono">Select Date</label>
              <input
                type="date"
                required
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                  darkMode
                    ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                    : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                }`}
              />
            </div>

            {/* Guest count */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-xs uppercase tracking-widest text-gold-500 font-semibold font-mono">Number of Guests</label>
              <div className="grid grid-cols-6 gap-2">
                {[1, 2, 3, 4, 5, 6].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setGuestCount(count)}
                    className={`py-3 rounded border text-sm font-bold font-mono transition-all duration-300 ${
                      guestCount === count
                        ? 'bg-gradient-to-tr from-gold-600 to-gold-400 border-transparent text-white shadow-lg scale-105'
                        : darkMode
                          ? 'bg-obsidian-950/80 border-gold-500/20 text-white hover:border-gold-500/50'
                          : 'bg-white border-gold-500/40 text-obsidian-950 hover:border-gold-500'
                    }`}
                  >
                    {count === 6 ? '6+' : count}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot Picker */}
            <div className="space-y-2 md:col-span-2">
              <div className="flex justify-between items-center">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-semibold font-mono">Select Dining Time</label>
                <button
                  type="button"
                  onClick={() => setCustomTimeActive(!customTimeActive)}
                  className="text-[10px] uppercase font-mono tracking-widest text-gold-500 hover:text-gold-400 underline transition-colors"
                >
                  {customTimeActive ? 'Use Presets' : 'Custom Time'}
                </button>
              </div>
              
              {!customTimeActive ? (
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {['12:30 PM', '1:30 PM', '3:00 PM', '6:30 PM', '8:00 PM', '9:30 PM'].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot)}
                      className={`py-3 rounded border text-[11px] font-serif tracking-widest uppercase transition-all duration-300 ${
                        selectedTimeSlot === slot
                          ? 'bg-gradient-to-tr from-gold-600 to-gold-400 border-transparent text-white shadow-lg scale-105'
                          : darkMode
                            ? 'bg-obsidian-950/80 border-gold-500/20 text-white/80 hover:border-gold-500/50'
                            : 'bg-white border-gold-500/40 text-obsidian-950 hover:border-gold-500'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  type="time"
                  required
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                    darkMode
                      ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                      : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
                  }`}
                />
              )}
            </div>

            {/* Seating Zones */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-xs uppercase tracking-widest text-gold-500 font-semibold font-mono flex items-center gap-1.5">
                <Users size={12} /> Select Seating Zone
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { id: 'La Grande Salle', label: 'Grande Salle', desc: 'Main Piano Hall', icon: '🍷' },
                  { id: "The Chef's Atelier", label: "Chef's Atelier", desc: 'Counter Desk', icon: '🍳' },
                  { id: "L'Observatoire", label: "L'Observatoire", desc: 'Private Balcony', icon: '✨' },
                  { id: 'Le Jardin d\'Or', label: 'Jardin d\'Or', desc: 'Al Fresco Deck', icon: '🌙' }
                ].map((zone) => (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => {
                      setSeatingZone(zone.id);
                      setSelectedTable(null);
                    }}
                    className={`p-3 rounded border text-left transition-all duration-300 ${
                      seatingZone === zone.id
                        ? 'border-gold-500 bg-gold-500/10 text-gold-400 scale-102 shadow-md'
                        : darkMode
                          ? 'border-gold-500/10 bg-obsidian-950/40 hover:border-gold-500/30'
                          : 'border-gold-500/20 bg-white hover:border-gold-500/40'
                    }`}
                  >
                    <span className="text-xl mb-1 block">{zone.icon}</span>
                    <h5 className="font-serif text-[11px] font-bold uppercase tracking-wider">{zone.label}</h5>
                    <p className="text-[9px] text-gray-500 mt-0.5 leading-none">{zone.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Room Blueprint layout */}
            <div className="space-y-3 md:col-span-2">
              <div className="flex justify-between items-baseline">
                <label className="text-xs uppercase tracking-widest text-gold-500 font-semibold font-mono">
                  Visual Room Layout Plan
                </label>
                <span className="text-[9px] text-gray-500 italic">Select an available golden table</span>
              </div>
              
              <div className={`p-6 rounded-lg border flex flex-col items-center justify-center relative min-h-[160px] ${
                darkMode ? 'bg-obsidian-950/60 border-gold-500/10' : 'bg-gold-50/20 border-gold-500/15'
              }`}>
                <div className="w-full text-center mb-6">
                  <div className="inline-block px-4 py-0.5 rounded-full border border-gold-500/15 bg-gold-500/5 text-[9px] uppercase tracking-widest font-mono text-gold-400/80">
                    {seatingZone === "The Chef's Atelier" ? 'Chef Plating Deck' : 'Grand Piano Stage'}
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                  {getTablesForZone(seatingZone).map((table) => {
                    const isReserved = table.status === 'reserved';
                    const isSelected = selectedTable === table.id;
                    return (
                      <motion.button
                        key={table.id}
                        type="button"
                        disabled={isReserved}
                        whileHover={!isReserved ? { scale: 1.08 } : {}}
                        whileTap={!isReserved ? { scale: 0.95 } : {}}
                        onClick={() => setSelectedTable(table.id)}
                        className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center relative border transition-all ${
                          isReserved
                            ? 'bg-gray-800/10 border-gray-800/20 text-gray-600 cursor-not-allowed opacity-40'
                            : isSelected
                              ? 'bg-gradient-to-tr from-gold-600 to-gold-400 border-transparent text-white shadow-lg shadow-gold-500/20 scale-105'
                              : darkMode
                                ? 'bg-obsidian-900 border-gold-500/20 hover:border-gold-500 text-gold-300'
                                : 'bg-white border-gold-500/30 hover:border-gold-500 text-gold-600'
                        }`}
                      >
                        <span className="text-[10px] font-bold font-mono">{table.id.split(' ').pop()}</span>
                        <span className="text-[8px] mt-0.5 opacity-80 leading-none">
                          {table.capacity}p
                        </span>
                        <span className={`absolute top-1 right-1 h-1.5 w-1.5 rounded-full ${
                          isReserved ? 'bg-red-500' : isSelected ? 'bg-white animate-ping' : 'bg-emerald-500'
                        }`} />
                      </motion.button>
                    );
                  })}
                </div>

                <div className="w-full flex justify-center gap-6 mt-6 text-[9px] font-mono uppercase tracking-widest text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" /> Available
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-gold-500" /> Selected
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-gray-500" /> Reserved
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Special Requests */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gold-500 font-semibold font-mono">Special Requests (Allergies, preferences)</label>
            <textarea
              name="specialRequests"
              rows="3"
              value={formData.specialRequests}
              onChange={handleInputChange}
              placeholder="E.g., Gluten allergy, request window seat..."
              className={`w-full p-3 rounded border text-sm focus:outline-none focus:ring-1 transition-all ${
                darkMode
                  ? 'bg-obsidian-950/80 border-gold-500/20 text-white focus:ring-gold-500/50 focus:border-gold-500'
                  : 'bg-white border-gold-500/40 text-obsidian-950 focus:ring-gold-500 focus:border-gold-500'
              }`}
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-white font-serif text-sm tracking-widest uppercase rounded shadow-lg hover:shadow-gold-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Confirm Luxury Reservation
          </button>
        </motion.form>

      </div>

      {/* RESERVATION TICKET MODAL */}
      <AnimatePresence>
        {bookingSuccess && latestBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className={`w-full max-w-md border border-gold-500/30 rounded-xl overflow-hidden shadow-2xl ${
                darkMode ? 'bg-obsidian-900 text-white' : 'bg-white text-obsidian-950'
              }`}
            >
              <div className="bg-gradient-to-r from-gold-700 via-gold-500 to-gold-700 py-6 px-6 text-center space-y-1 relative">
                <CheckCircle size={36} className="text-white mx-auto mb-2 animate-bounce" />
                <h3 className="font-serif text-lg font-bold tracking-widest uppercase text-white">Reservation Confirmed</h3>
                <p className="text-[10px] text-white/95 uppercase font-mono tracking-widest">L'Étoile Haute Cuisine</p>
                <div className="absolute top-2 right-2">
                  <button 
                    onClick={() => dispatch(resetBookingStatus())}
                    className="text-white/80 hover:text-white"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="p-8 space-y-6 relative">
                <div className="absolute top-1/2 -left-3 h-6 w-6 rounded-full bg-black/80 border-r border-gold-500/20 -translate-y-1/2" />
                <div className="absolute top-1/2 -right-3 h-6 w-6 rounded-full bg-black/80 border-l border-gold-500/20 -translate-y-1/2" />

                <div className="text-center pb-4 border-b border-gold-500/10">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gold-500">Ticket Number</span>
                  <h4 className="font-mono text-2xl font-bold tracking-widest text-gold-400 mt-1">{latestBooking.id}</h4>
                </div>

                <div className="space-y-4 text-sm font-sans">
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Guest Name:</span>
                    <span className="font-semibold text-right">{latestBooking.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Guests Count:</span>
                    <span className="font-semibold">{latestBooking.guests} {latestBooking.guests === '1' ? 'Person' : 'People'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Dining Zone:</span>
                    <span className="font-semibold text-gold-400">{latestBooking.zone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Table Secure:</span>
                    <span className="font-semibold text-gold-400">{latestBooking.tableNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Dining Date:</span>
                    <span className="font-semibold">{latestBooking.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-medium">Dining Time:</span>
                    <span className="font-semibold">{latestBooking.time}</span>
                  </div>
                  {latestBooking.specialRequests && (
                    <div className="pt-2 border-t border-gold-500/5">
                      <span className="text-gray-400 font-medium text-xs">Special Requests:</span>
                      <p className="text-xs italic text-gray-500 mt-1">{latestBooking.specialRequests}</p>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => dispatch(resetBookingStatus())}
                  className="w-full py-3 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-serif text-xs tracking-widest uppercase rounded shadow hover:from-gold-500 hover:to-gold-400 transition-colors"
                >
                  Dismiss Ticket
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
