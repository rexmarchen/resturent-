
import React from 'react';
import { motion } from 'framer-motion';

const Menu: React.FC = () => {
  const menuCategories = [
    {
      title: "Traditional Tapas",
      items: [
        { name: "Pimientos de Padrón", desc: "Sautéed Galician peppers with sea salt flakes.", price: "£6.50" },
        { name: "Patatas Bravas", desc: "Crispy potato cubes with spicy tomato bravas sauce & alioli.", price: "£6.00" },
        { name: "Albóndigas", desc: "Beef and pork meatballs in a rich red wine reduction.", price: "£7.50" },
        { name: "Croquetas de Jamón", desc: "Creamy Serrano ham croquettes, handmade daily.", price: "£7.00" }
      ]
    },
    {
      title: "From the Atlantic",
      items: [
        { name: "Gambas al Ajillo", desc: "King prawns sizzling in garlic, chili, and olive oil.", price: "£9.50" },
        { name: "Pulpo a la Gallega", desc: "Sliced octopus with potatoes, smoked paprika and EVOO.", price: "£12.50" },
        { name: "Bacalao à Brás", desc: "Shredded cod with onions, straw potatoes, and eggs.", price: "£14.00" }
      ]
    },
    {
      title: "Signature Main Plates",
      items: [
        { name: "Portuguese Cataplana", desc: "Fisherman's stew of clams, mussels, and fish in a copper pot.", price: "£21.00" },
        { name: "Paella Valenciana", desc: "Classic saffron rice with chicken, rabbit, and green beans.", price: "£18.50" },
        { name: "Bife à Portuguesa", desc: "Sirloin steak topped with presunto and a fried egg.", price: "£22.50" }
      ]
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <span className="text-red-800 font-bold tracking-[0.3em] uppercase text-sm">Authentic Flavours</span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold mt-4 mb-6">The Menu</h1>
          <div className="w-24 h-1 bg-gold mx-auto" />
        </motion.div>

        <div className="space-y-24">
          {menuCategories.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-12"
            >
              <div className="md:col-span-1">
                <h2 className="text-3xl font-serif font-bold text-stone-900 sticky top-40">{cat.title}</h2>
              </div>
              <div className="md:col-span-2 space-y-12">
                {cat.items.map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-xl font-bold group-hover:text-red-800 transition-colors">{item.name}</h3>
                      <div className="flex-grow mx-4 border-b border-dotted border-stone-200" />
                      <span className="font-serif font-bold text-lg">{item.price}</span>
                    </div>
                    <p className="text-stone-500 font-light leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 bg-stone-50 rounded-[3rem] text-center"
        >
          <h3 className="text-2xl font-serif italic mb-4">Vegan & Gluten-Free options available upon request.</h3>
          <p className="text-stone-500 max-w-lg mx-auto">Please inform your server of any allergies before ordering. All our food is freshly prepared in a kitchen that handles nuts and dairy.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Menu;
