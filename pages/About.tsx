
import React from 'react';
import { motion } from 'framer-motion';
import { History, Award, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white overflow-hidden">
      {/* Narrative Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-32">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="lg:w-1/2"
          >
            <span className="text-red-800 font-bold uppercase tracking-widest text-xs">Our Heritage</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mt-4 mb-8 leading-tight">
              A Taste of <br /> <span className="italic text-gold">Lisbon</span> in the Heart of Wales.
            </h1>
            <p className="text-xl text-stone-600 leading-relaxed font-light mb-8">
              Founded in 2020, Lisbon Tapas was born from a singular vision: to transplant the soulful, sun-drenched flavours of the Iberian Peninsula to Wrexham. 
            </p>
            <p className="text-stone-500 leading-relaxed mb-10">
              Every dish we serve is a tribute to the family kitchens of Portugal and Spain. We source our spices from the hills of the Douro and our passion from the vibrant streets of Lisbon.
            </p>
            <div className="flex gap-12">
               <div className="text-center">
                 <p className="text-4xl font-serif font-bold text-red-800">5k+</p>
                 <p className="text-xs uppercase font-bold text-stone-400">Guests</p>
               </div>
               <div className="text-center">
                 <p className="text-4xl font-serif font-bold text-red-800">5yr</p>
                 <p className="text-xs uppercase font-bold text-stone-400">History</p>
               </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:w-1/2 relative"
          >
            <div className="absolute -inset-4 border border-stone-100 rounded-[3rem] -z-10 translate-x-4 translate-y-4" />
            <img 
              src="https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&q=80&w=1200" 
              className="w-full rounded-[3rem] shadow-2xl" 
              alt="Lisbon Interior" 
            />
          </motion.div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-stone-50 py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-6">
              <Award className="w-10 h-10 text-red-800" />
              <h3 className="text-2xl font-serif font-bold">Absolute Quality</h3>
              <p className="text-stone-500 font-light">We never compromise. From our hand-pressed olive oil to our wild-caught seafood, quality is our north star.</p>
            </div>
            <div className="space-y-6">
              <History className="w-10 h-10 text-red-800" />
              <h3 className="text-2xl font-serif font-bold">Timeless Tradition</h3>
              <p className="text-stone-500 font-light">Recipes that have survived generations, now curated for a modern, sophisticated dining experience.</p>
            </div>
            <div className="space-y-6">
              <Heart className="w-10 h-10 text-red-800" />
              <h3 className="text-2xl font-serif font-bold">Wrexham Spirit</h3>
              <p className="text-stone-500 font-light">We are proud members of the Wrexham community, providing a warm, family-focused sanctuary for all.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
