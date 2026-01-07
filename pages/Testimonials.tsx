
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    { name: "Emily R.", type: "Dine-In", text: "Hands down the best restaurant in Wrexham. Every dish was outstanding." },
    { name: "Mark T.", type: "Family Dinner", text: "Perfect family restaurant in Wrexham. Clean, welcoming, and delicious food." },
    { name: "Ayesha K.", type: "Online Booking", text: "Loved how easy it was to book online. Food and service were excellent." },
    { name: "David P.", type: "Date Night", text: "Great atmosphere and friendly staff. Highly recommended." },
    { name: "Laura S.", type: "Tapas Lover", text: "Authentic flavours and generous portions." },
    { name: "Tom B.", type: "Regular Customer", text: "Consistent quality every visit." },
    { name: "Nina D.", type: "Visiting Wrexham", text: "Best dine-in restaurant near me while visiting." },
    { name: "Chris W.", type: "Local Resident", text: "Reliable, tasty, and welcoming." }
  ];

  return (
    <div className="pt-20">
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6">Guest Reviews</h1>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            We are proud to have served over 5,000 happy customers in the last 5 years. Here is what some of them have to say about their experience at Lisbon Tapas.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {reviews.map((r, i) => (
              <div key={i} className="break-inside-avoid bg-white p-8 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex text-yellow-500 mb-4">
                  {[...Array(5)].map((_, star) => (
                    <span key={star}>★</span>
                  ))}
                </div>
                <p className="text-lg italic text-stone-700 mb-6 leading-relaxed">
                  "{r.text}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 text-red-700 flex items-center justify-center rounded-full font-bold">
                    {r.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold">{r.name}</h4>
                    <p className="text-xs text-stone-500 uppercase tracking-widest">{r.type}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-red-700 text-white text-center">
        <h2 className="text-3xl font-bold mb-8 italic">Join the 5,000+ satisfied customers.</h2>
        <a href="#/booking" className="bg-white text-red-700 px-8 py-4 rounded-full font-bold hover:bg-stone-100 transition-colors">
          Experience Lisbon Tapas Today
        </a>
      </section>
    </div>
  );
};

export default Testimonials;
