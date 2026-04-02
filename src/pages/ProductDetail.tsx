import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Star, ArrowLeft, Plus, Minus, Info } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [showNutrition, setShowNutrition] = useState(false);

  // Mock product data
  const product = {
    id: 1,
    name: "Original Blood",
    flavor: "Cherry & Citrus",
    color: "from-red-600 to-red-900",
    price: 24.99,
    rating: 4.9,
    reviews: 1284,
    description: "The one that started it all. A bold punch of cherry with a sharp citrus finish. Formulated for maximum intensity and zero apologies.",
    ingredients: "Carbonated Water, Citric Acid, Natural Flavors, Caffeine (300mg), Sucralose, Red 40.",
    nutrition: {
      calories: 10,
      sugar: "0g",
      caffeine: "300mg",
      carbs: "2g"
    }
  };

  return (
    <main className="pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <Link to="/flavors" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Arsenal
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Visual */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative h-[500px] md:h-[700px] rounded-3xl bg-brand-gray border border-white/5 flex items-center justify-center overflow-hidden group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-20`} />
            
            {/* 3D/Image Placeholder */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative z-10 w-48 h-80 bg-gradient-to-b from-white/10 to-white/5 rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(230,0,0,0.3)] flex items-center justify-center group-hover:scale-105 transition-transform duration-500"
            >
              <span className="font-display font-black text-5xl text-white/20 -rotate-90 whitespace-nowrap">
                {product.name}
              </span>
            </motion.div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-brand-red text-brand-red' : 'text-gray-600'}`} />
                ))}
              </div>
              <span className="text-gray-400 text-sm font-medium">{product.reviews} Reviews</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-2">
              {product.name}
            </h1>
            <p className="text-2xl text-brand-red font-bold mb-6">{product.flavor}</p>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="text-3xl font-display font-bold mb-8">${product.price} <span className="text-lg text-gray-500 font-sans font-normal">/ 12-Pack</span></div>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <div className="flex items-center justify-between bg-brand-black border border-white/20 rounded-full px-4 h-14 sm:w-40">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:text-brand-red transition-colors">
                  <Minus className="w-5 h-5" />
                </button>
                <span className="font-bold text-lg">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:text-brand-red transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <Button size="lg" className="flex-1 text-lg">Add to Cart</Button>
            </div>

            {/* Accordions */}
            <div className="border-t border-white/10 pt-6 space-y-4">
              <button 
                onClick={() => setShowNutrition(!showNutrition)}
                className="flex items-center justify-between w-full text-left font-display font-bold text-xl uppercase hover:text-brand-red transition-colors"
              >
                Nutrition & Ingredients
                <Info className="w-5 h-5" />
              </button>
              
              <AnimatePresence>
                {showNutrition && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="py-4 text-gray-400 space-y-4">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="bg-brand-black p-4 rounded-xl border border-white/5 text-center">
                          <span className="block text-2xl font-bold text-white mb-1">{product.nutrition.calories}</span>
                          <span className="text-xs uppercase tracking-wider">Calories</span>
                        </div>
                        <div className="bg-brand-black p-4 rounded-xl border border-white/5 text-center">
                          <span className="block text-2xl font-bold text-white mb-1">{product.nutrition.sugar}</span>
                          <span className="text-xs uppercase tracking-wider">Sugar</span>
                        </div>
                        <div className="bg-brand-black p-4 rounded-xl border border-white/5 text-center">
                          <span className="block text-2xl font-bold text-white mb-1">{product.nutrition.caffeine}</span>
                          <span className="text-xs uppercase tracking-wider">Caffeine</span>
                        </div>
                        <div className="bg-brand-black p-4 rounded-xl border border-white/5 text-center">
                          <span className="block text-2xl font-bold text-white mb-1">{product.nutrition.carbs}</span>
                          <span className="text-xs uppercase tracking-wider">Carbs</span>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed">
                        <strong className="text-white">Ingredients:</strong> {product.ingredients}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
