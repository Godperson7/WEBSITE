import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export function Flavors() {
  const products = [
    { id: 1, name: "Original Blood", flavor: "Cherry & Citrus", color: "from-red-600 to-red-900", desc: "The one that started it all. A bold punch of cherry with a sharp citrus finish." },
    { id: 2, name: "Midnight Void", flavor: "Blackberry & Lime", color: "from-purple-600 to-gray-900", desc: "Dark, mysterious, and surprisingly refreshing. For the night owls." },
    { id: 3, name: "Neon Shock", flavor: "Electric Lemonade", color: "from-brand-neon to-pink-900", desc: "A high-voltage sour lemonade that wakes up your senses instantly." },
    { id: 4, name: "Arctic Burn", flavor: "Mint & Blueberry", color: "from-blue-400 to-blue-900", desc: "Ice cold mint meets sweet blueberry. A chilling sensation." },
    { id: 5, name: "Toxic Gold", flavor: "Mango & Habanero", color: "from-yellow-400 to-orange-600", desc: "Sweet tropical mango followed by a spicy kick. Not for the faint of heart." },
    { id: 6, name: "Phantom Zero", flavor: "Sugar-Free Original", color: "from-gray-400 to-gray-800", desc: "All the rebellion, none of the sugar. The classic taste, zero guilt." },
  ];

  return (
    <main className="pt-32 pb-20 px-4 md:px-6 container mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-4">
          The <span className="text-brand-red">Arsenal</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Explore our full lineup of unapologetic flavors. Find your weapon of choice.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, i) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group relative rounded-3xl bg-brand-gray p-8 overflow-hidden border border-white/5 hover:border-brand-red/50 transition-colors flex flex-col h-full"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
            
            <Link to={`/flavors/${product.id}`} className="relative z-10 h-64 mb-8 flex items-center justify-center cursor-pointer">
              <div className="w-32 h-48 bg-gradient-to-b from-white/10 to-white/5 rounded-xl border border-white/10 shadow-2xl group-hover:scale-110 transition-transform duration-500 flex items-center justify-center">
                <span className="font-display font-black text-4xl text-white/20 -rotate-90 whitespace-nowrap">
                  {product.name}
                </span>
              </div>
            </Link>

            <div className="relative z-10 flex-grow flex flex-col">
              <Link to={`/flavors/${product.id}`}>
                <h3 className="text-2xl font-display font-bold uppercase mb-2 group-hover:text-brand-red transition-colors">{product.name}</h3>
              </Link>
              <p className="text-brand-red font-medium mb-4">{product.flavor}</p>
              <p className="text-gray-400 text-sm mb-8 flex-grow">{product.desc}</p>
              <div className="flex gap-4 mt-auto">
                <Button className="flex-1 group-hover:bg-brand-neon">Add to Cart</Button>
                <Link to={`/flavors/${product.id}`}>
                  <Button variant="outline" className="px-4">Details</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
