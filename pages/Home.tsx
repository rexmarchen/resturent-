
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Star, ShieldCheck, Users, MapPin, ChefHat } from 'lucide-react';
import { FAQS } from '../constants';

const Home: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" as const }
  };

  const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="bg-transparent overflow-hidden">
      {/* Immersive Professional Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=2400" 
            className="w-full h-full object-cover" 
            alt="Lisbon Tapas Professional Background" 
          />
        </motion.div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-gold font-bold tracking-[0.4em] uppercase mb-6 text-sm">Est. 2020 • Wrexham's Finest</span>
            <h1 className="text-6xl md:text-9xl font-serif font-bold text-white mb-8 leading-[0.95] tracking-tighter">
              The Art of <br /> <span className="italic text-gold">Iberian</span> Soul
            </h1>
            <p className="text-xl text-stone-200 mb-12 max-w-xl leading-relaxed font-light opacity-90">
              An award-winning sanctuary where traditional Portuguese heritage meets modern culinary refinement in the heart of Wrexham.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/booking" className="group bg-red-800 text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-red-900 transition-all flex items-center justify-center gap-2 shadow-[0_20px_50px_rgba(139,0,0,0.3)]">
                Reserve a Table
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/menu" className="bg-white/10 backdrop-blur-xl border border-white/30 text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-stone-900 transition-all text-center">
                Explore Menu
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Subtle Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block"
        >
          <div className="w-px h-16 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* Trust & Prestige Section */}
      <section className="py-24 bg-white/40 backdrop-blur-sm border-y border-stone-100">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-12"
          >
            {[
              { label: 'Years of Excellence', val: '5+', icon: ShieldCheck },
              { label: 'Happy Diners', val: '5k+', icon: Users },
              { label: 'Hygiene Rating', val: '5★', icon: Star },
              { label: 'Local Rank', val: '#1', icon: MapPin },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp} className="flex flex-col items-center text-center space-y-2">
                <stat.icon className="w-6 h-6 text-red-800 mb-2" />
                <p className="text-4xl font-serif font-bold text-stone-900">{stat.val}</p>
                <p className="text-xs uppercase tracking-widest text-stone-400 font-bold">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* The Experience Section */}
      <section className="py-40 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <motion.div 
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="lg:w-1/2 relative"
            >
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-stone-200/50 rounded-full -z-10 blur-3xl" />
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200" className="rounded-3xl shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-1000" alt="Plating" />
              <div className="absolute -bottom-10 -right-10 bg-stone-900 p-10 rounded-3xl shadow-2xl text-white z-20 hidden md:block">
                <ChefHat className="w-10 h-10 mb-4 text-gold" />
                <p className="text-xs uppercase tracking-widest font-bold opacity-60">Our Philosophy</p>
                <h4 className="text-3xl font-serif italic mt-1 leading-tight">Authenticity in <br /> every grain of salt.</h4>
              </div>
            </motion.div>
            
            <motion.div 
              {...fadeInUp}
              className="lg:w-1/2 space-y-10"
            >
              <span className="text-red-800 font-bold uppercase tracking-widest text-xs">Exquisite Gastronomy</span>
              <h2 className="text-6xl font-serif font-bold text-stone-900 leading-[1.1]">
                Tradition Meets <br /> Modern Refinement
              </h2>
              <p className="text-xl text-stone-500 leading-relaxed font-light">
                At Lisbon Tapas, we don't just serve food; we curate moments. Our chefs utilize generational recipes passed down from the heart of Portugal, adapted for the sophisticated palate.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-6">
                <div className="space-y-4">
                  <div className="w-12 h-1 bg-gold" />
                  <h5 className="font-bold text-stone-900 uppercase text-xs tracking-[0.2em]">Premium Sourcing</h5>
                  <p className="text-sm text-stone-500 leading-relaxed">Only the finest Iberian imports and local organic produce from north Wales.</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-1 bg-red-800" />
                  <h5 className="font-bold text-stone-900 uppercase text-xs tracking-[0.2em]">Vintage Cellar</h5>
                  <p className="text-sm text-stone-500 leading-relaxed">Over 50 hand-picked labels from the historic Douro and Rioja regions.</p>
                </div>
              </div>

              <Link to="/about" className="inline-block pt-8 font-bold text-stone-900 group">
                <span className="relative pb-2">
                  The Story Behind Our Plates
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-800 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                </span>
                <span className="ml-3">→</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Grid */}
      <section className="py-40 bg-stone-900 text-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div>
              <span className="text-gold font-bold uppercase tracking-widest text-xs">Chef's Recommendations</span>
              <h2 className="text-6xl font-serif font-bold mt-4 leading-tight">Masterpieces of <br /> the Atlantic</h2>
            </div>
            <Link to="/menu" className="text-gold font-bold hover:text-white transition-colors tracking-widest uppercase text-sm border-b border-gold pb-2">View Full Menu</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Gambas Al Ajillo', desc: 'Wild-caught king prawns, sizzling in virgin olive oil with garlic flakes and Piri-Piri.', img: 'https://images.unsplash.com/photo-1559740196-193496055bc0?auto=format&fit=crop&q=80&w=800' },
              { name: 'Arroz de Mariscos', desc: 'A rich Portuguese seafood rice, infused with saffron and atlantic ocean sea-spray.', img: 'https://images.unsplash.com/photo-1534080564607-c98752441017?auto=format&fit=crop&q=80&w=800' },
              { name: 'Chorizo à Bombeiro', desc: 'Traditional Portuguese flaming sausage, ignited table-side for a theatrical touch.', img: 'https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?auto=format&fit=crop&q=80&w=800' },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -15 }}
                className="group cursor-pointer"
              >
                <div className="overflow-hidden rounded-3xl aspect-[3/4] mb-8 shadow-2xl">
                  <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0" alt={item.name} />
                </div>
                <h3 className="text-3xl font-serif font-bold mb-3 group-hover:text-gold transition-colors">{item.name}</h3>
                <p className="text-stone-400 text-sm leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern FAQ with Backdrop Blur */}
      <section className="py-40 bg-transparent">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-20">
             <span className="text-red-800 font-bold uppercase tracking-widest text-xs">Service & Logistics</span>
             <h2 className="text-5xl font-serif font-bold mt-4">Common Questions</h2>
          </div>
          <div className="space-y-6">
            {FAQS.map((faq, i) => (
              <motion.details 
                key={i} 
                className="group rounded-[2rem] border border-stone-200 bg-white/50 backdrop-blur-sm overflow-hidden transition-all hover:shadow-lg"
              >
                <summary className="p-8 flex justify-between items-center font-bold cursor-pointer list-none hover:bg-white transition-colors">
                  <span className="text-lg">{faq.question}</span>
                  <div className="w-10 h-10 rounded-full bg-stone-50 flex items-center justify-center group-open:rotate-90 transition-transform">
                    <ChevronRight className="w-5 h-5 text-red-800" />
                  </div>
                </summary>
                <div className="p-8 pt-0 text-stone-500 leading-relaxed font-light">
                  {faq.answer}
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Epic Final CTA */}
      <section className="py-40 px-6">
        <motion.div 
          whileHover={{ scale: 1.005 }}
          className="max-w-7xl mx-auto bg-stone-900 rounded-[4rem] p-16 lg:p-32 text-center relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
        >
          <div className="absolute inset-0 opacity-30 pointer-events-none">
             <img src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=40&w=1600" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-6xl md:text-8xl font-serif font-bold text-white mb-12 leading-[1.1]">
              A Seat at the <br /> <span className="text-gold italic">Iberian</span> Table
            </h2>
            <p className="text-stone-300 text-xl mb-16 font-light">Limited availability for weekend sessions. We recommend booking 7 days in advance for groups over 6.</p>
            <Link to="/booking" className="inline-block bg-white text-stone-900 px-16 py-7 rounded-full font-bold text-xl hover:bg-red-800 hover:text-white transition-all shadow-2xl hover:scale-105 active:scale-95">
              Secure Your Reservation
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
