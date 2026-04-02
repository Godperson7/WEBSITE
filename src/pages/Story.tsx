import { motion } from "motion/react";

export function Story() {
  return (
    <main className="pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-6">
            The <span className="text-brand-red">Rebellion</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-medium leading-relaxed">
            We started in a garage in 2018 because we were sick of the same boring, watered-down drinks dominating the shelves. We wanted something that hit harder, tasted better, and didn't apologize for it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden h-[500px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1541535881962-3bb380b08458?q=80&w=1000&auto=format&fit=crop" 
              alt="Mixing flavors" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tighter">10,000 Failed Experiments</h2>
            <p className="text-lg text-gray-400">
              Our first batch was undrinkable. Our second batch exploded. It took us two years and thousands of iterations to perfect the formula for Original Blood. We refused to compromise on intensity.
            </p>
            <p className="text-lg text-gray-400">
              When the big distributors told us our flavor profile was "too aggressive for the mass market," we knew we had exactly what we wanted.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center flex-row-reverse mb-32">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden h-[500px] md:order-last"
          >
            <img 
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop" 
              alt="Concert crowd" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tighter">Fueled by the Underground</h2>
            <p className="text-lg text-gray-400">
              We didn't launch with a multi-million dollar ad campaign. We handed out cans at skate parks, underground shows, and late-night street races.
            </p>
            <p className="text-lg text-gray-400">
              The culture adopted us because we are the culture. Today, Rebel Brew is a global phenomenon, but our soul is still in the streets.
            </p>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
