
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, Mail, User, Info, CheckCircle } from 'lucide-react';

const Booking: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24 bg-[#fcfbf7]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-stone-900 mb-6">Reservations</h1>
          <p className="text-xl text-stone-500 font-light max-w-2xl mx-auto">
            Book your culinary voyage at Lisbon Tapas. We recommend booking at least 48 hours in advance for weekends.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-5 space-y-12"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-bold text-red-900">Why Dine With Us?</h3>
              <div className="space-y-8">
                {[
                  { title: 'Authentic Experience', desc: 'True Iberian ingredients prepared by native chefs.', icon: Info },
                  { title: 'Private Dining', desc: 'Available for groups of 10-30 for special events.', icon: Users },
                  { title: 'Central Wrexham', icon: CheckCircle, desc: 'Conveniently located at 6 Church St.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border border-stone-100 shadow-sm flex items-center justify-center text-red-800 group-hover:bg-red-800 group-hover:text-white transition-colors">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900">{item.title}</h4>
                      <p className="text-stone-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-stone-900 p-8 rounded-[2rem] text-white">
              <p className="text-gold uppercase tracking-widest text-xs font-bold mb-4">Urgent Booking?</p>
              <h4 className="text-2xl font-serif mb-4 italic">Call us directly for tonight.</h4>
              <a href="tel:+441978123456" className="text-3xl font-bold">+44 1978 123456</a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-7"
          >
            <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl border border-stone-100 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle className="w-12 h-12" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold mb-4">A Table Awaits You!</h3>
                    <p className="text-stone-500 mb-10 max-w-sm mx-auto">We've sent the confirmation details to your email. We look forward to hosting you.</p>
                    <button onClick={() => setSubmitted(false)} className="text-red-800 font-bold hover:underline underline-offset-8">
                      Need another reservation?
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    exit={{ opacity: 0, y: -20 }}
                    onSubmit={handleSubmit} 
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="relative">
                        <label className="block text-xs uppercase tracking-widest font-bold text-stone-400 mb-3">Guests</label>
                        <div className="relative">
                          <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                          <select className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-red-800 transition-all appearance-none" required>
                            <option>1 Person</option>
                            <option>2 People</option>
                            <option>4 People</option>
                            <option>6+ People (Large Party)</option>
                          </select>
                        </div>
                      </div>
                      <div className="relative">
                        <label className="block text-xs uppercase tracking-widest font-bold text-stone-400 mb-3">Preferred Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                          <input type="date" className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-red-800 transition-all" required />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="relative">
                        <label className="block text-xs uppercase tracking-widest font-bold text-stone-400 mb-3">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                          <input type="text" placeholder="Gabriel Lisbon" className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-red-800 transition-all" required />
                        </div>
                      </div>
                      <div className="relative">
                        <label className="block text-xs uppercase tracking-widest font-bold text-stone-400 mb-3">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                          <input type="email" placeholder="gabriel@example.com" className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-red-800 transition-all" required />
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <label className="block text-xs uppercase tracking-widest font-bold text-stone-400 mb-3">Notes for the Chef</label>
                      <textarea rows={4} placeholder="Dietary restrictions or special occasions..." className="w-full bg-stone-50 border border-stone-200 rounded-2xl p-4 focus:ring-2 focus:ring-red-800 transition-all"></textarea>
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full bg-red-800 text-white py-6 rounded-full font-bold text-lg hover:bg-stone-900 transition-all shadow-xl shadow-red-900/10 flex items-center justify-center gap-3"
                    >
                      {loading ? (
                        <motion.div 
                          animate={{ rotate: 360 }} 
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          className="w-6 h-6 border-2 border-white border-t-transparent rounded-full" 
                        />
                      ) : (
                        'Request My Table'
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
