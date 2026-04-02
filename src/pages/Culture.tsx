import { motion } from "motion/react";
import { Play } from "lucide-react";

export function Culture() {
  const campaigns = [
    { id: 1, title: "Midnight Run 2025", type: "Video", img: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=1000&auto=format&fit=crop" },
    { id: 2, title: "Neon Shock Drop", type: "Event", img: "https://images.unsplash.com/photo-1470229722913-7c090b332da8?q=80&w=1000&auto=format&fit=crop" },
    { id: 3, title: "Skate Series Vol. 4", type: "Collab", img: "https://images.unsplash.com/photo-1564982752979-3f7bc974d29a?q=80&w=1000&auto=format&fit=crop" },
    { id: 4, title: "Underground Sounds", type: "Playlist", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop" },
  ];

  return (
    <main className="pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-6">
            The <span className="text-brand-red">Culture</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            More than a drink. It's a lifestyle. Check out our latest campaigns, collabs, and events.
          </p>
        </motion.div>

        {/* Featured Video */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative rounded-3xl overflow-hidden h-[400px] md:h-[600px] mb-20 group cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1540039155732-68473638c807?q=80&w=2000&auto=format&fit=crop" 
            alt="Featured Campaign" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-black/40 group-hover:bg-brand-black/20 transition-colors duration-500" />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="w-20 h-20 bg-brand-red/90 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(230,0,0,0.6)]">
              <Play className="w-8 h-8 text-white ml-1" />
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter drop-shadow-lg">
              Project: Zero Gravity
            </h2>
            <p className="text-xl font-bold mt-4 drop-shadow-md">Watch the full documentary</p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {campaigns.map((camp, i) => (
            <motion.div 
              key={camp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden h-[300px] cursor-pointer"
            >
              <img 
                src={camp.img} 
                alt={camp.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-brand-red font-bold tracking-widest uppercase text-sm mb-2">
                  {camp.type}
                </span>
                <h3 className="text-3xl font-display font-bold uppercase group-hover:text-brand-neon transition-colors">
                  {camp.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
