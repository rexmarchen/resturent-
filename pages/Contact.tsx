
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-red-800 font-bold uppercase tracking-[0.3em] text-xs">Reach Out</span>
            <h1 className="text-6xl font-serif font-bold mt-4 mb-12">Connect With Us</h1>
            
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-stone-50 flex items-center justify-center text-red-800 flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-lg">Our Location</h4>
                  <p className="text-stone-500">6 Church St, Wrexham LL13 8LS,<br />United Kingdom</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-stone-50 flex items-center justify-center text-red-800 flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-lg">Reservations</h4>
                  <p className="text-stone-500">+44 1978 123456</p>
                  <p className="text-stone-500">hello@lisbontapas.co.uk</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-stone-50 flex items-center justify-center text-red-800 flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-lg">Opening Hours</h4>
                  <p className="text-stone-500">Mon – Sun: 12:00 PM – 10:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-stone-100 flex gap-8">
               <a href="#" className="text-stone-400 hover:text-red-800 transition-colors"><Instagram /></a>
               <a href="#" className="text-stone-400 hover:text-red-800 transition-colors"><Facebook /></a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-stone-50 p-12 rounded-[3rem] shadow-sm border border-stone-100"
          >
            <h3 className="text-3xl font-serif font-bold mb-8">Direct Enquiries</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-bold uppercase text-stone-400 mb-2 block">Name</label>
                  <input type="text" className="w-full bg-white border-transparent rounded-2xl p-4 focus:ring-2 focus:ring-red-800 outline-none transition-all" required />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-stone-400 mb-2 block">Email</label>
                  <input type="email" className="w-full bg-white border-transparent rounded-2xl p-4 focus:ring-2 focus:ring-red-800 outline-none transition-all" required />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-stone-400 mb-2 block">Subject</label>
                <select className="w-full bg-white border-transparent rounded-2xl p-4 focus:ring-2 focus:ring-red-800 outline-none transition-all">
                  <option>Large Party Enquiries</option>
                  <option>Corporate Events</option>
                  <option>General Question</option>
                  <option>Career Opportunities</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-stone-400 mb-2 block">Message</label>
                <textarea rows={6} className="w-full bg-white border-transparent rounded-2xl p-4 focus:ring-2 focus:ring-red-800 outline-none transition-all" required></textarea>
              </div>
              <button className="w-full bg-stone-900 text-white py-5 rounded-full font-bold text-lg hover:bg-red-800 transition-all shadow-xl shadow-stone-900/10">
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
