import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Search, Navigation } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Locator() {
  const [searchQuery, setSearchQuery] = useState("");

  const locations = [
    { id: 1, name: "Neon Nights Bodega", address: "123 Cyber St, Neo City", distance: "0.8 miles", stock: "High" },
    { id: 2, name: "Underground Mart", address: "456 Sublevel Ave, Neo City", distance: "1.2 miles", stock: "Medium" },
    { id: 3, name: "Apex Supermarket", address: "789 Highrise Blvd, Neo City", distance: "2.5 miles", stock: "Low" },
    { id: 4, name: "Midnight Convenience", address: "101 Dark Alley, Neo City", distance: "3.1 miles", stock: "High" },
  ];

  return (
    <main className="pt-32 pb-20 h-screen flex flex-col">
      <div className="container mx-auto px-4 md:px-6 flex-grow flex flex-col">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-4">
            Find Your <span className="text-brand-red">Fix</span>
          </h1>
          
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Enter Zip Code or City" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-brand-gray border border-white/10 rounded-full py-4 pl-12 pr-6 focus:outline-none focus:border-brand-red text-white"
              />
            </div>
            <Button className="shrink-0">
              <Navigation className="w-5 h-5 mr-2" /> Use My Location
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow min-h-0">
          {/* List */}
          <div className="bg-brand-gray rounded-3xl border border-white/5 overflow-y-auto p-4 space-y-4">
            {locations.map((loc, i) => (
              <motion.div 
                key={loc.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-brand-black border border-white/5 hover:border-brand-red/50 transition-colors cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display font-bold text-lg group-hover:text-brand-red transition-colors">{loc.name}</h3>
                  <span className="text-sm text-gray-400">{loc.distance}</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">{loc.address}</p>
                <div className="flex justify-between items-center">
                  <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full ${
                    loc.stock === 'High' ? 'bg-green-500/20 text-green-400' : 
                    loc.stock === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {loc.stock} Stock
                  </span>
                  <button className="text-brand-red hover:text-white transition-colors">
                    <MapPin className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Map Placeholder */}
          <div className="lg:col-span-2 bg-brand-gray rounded-3xl border border-white/5 relative overflow-hidden hidden md:block">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30 grayscale" />
            <div className="absolute inset-0 bg-brand-black/50" />
            
            {/* Fake Map Pins */}
            <div className="absolute top-1/4 left-1/3 w-6 h-6 bg-brand-red rounded-full shadow-[0_0_15px_rgba(230,0,0,0.8)] border-2 border-white animate-pulse" />
            <div className="absolute top-1/2 left-1/2 w-6 h-6 bg-brand-red rounded-full shadow-[0_0_15px_rgba(230,0,0,0.8)] border-2 border-white" />
            <div className="absolute bottom-1/3 right-1/4 w-6 h-6 bg-brand-red rounded-full shadow-[0_0_15px_rgba(230,0,0,0.8)] border-2 border-white" />
            
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="bg-brand-black/80 backdrop-blur px-6 py-3 rounded-full font-display font-bold tracking-widest uppercase border border-white/10">
                Interactive Map Area
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
