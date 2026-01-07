
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="text-2xl font-bold text-white font-serif mb-6 block">Lisbon Tapas</Link>
          <p className="text-sm leading-relaxed">
            Authentic Portuguese & Spanish tapas in the heart of Wrexham. Experience the rich flavours of the Iberian peninsula.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/" className="hover:text-red-500 transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-red-500 transition-colors">Our Story</Link></li>
            <li><Link to="/booking" className="hover:text-red-500 transition-colors">Book a Table</Link></li>
            <li><Link to="/testimonials" className="hover:text-red-500 transition-colors">Testimonials</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li>6 Church St, Wrexham LL13 8LS</li>
            <li>United Kingdom</li>
            <li>Phone: +44 1978 123456</li>
            <li>Email: hello@lisbontapas.co.uk</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Hours</h4>
          <ul className="space-y-4 text-sm">
            <li>Monday – Sunday</li>
            <li className="text-white font-medium">12:00 PM – 10:00 PM</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-stone-800 text-center text-xs text-stone-500">
        <p>© {new Date().getFullYear()} Lisbon Tapas Restaurant. All rights reserved. Best Restaurant in Wrexham.</p>
      </div>
    </footer>
  );
};

export default Footer;
