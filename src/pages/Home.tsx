import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Star, MapPin } from "lucide-react";

export function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection />
      <MarqueeSection />
      <FeaturedProducts />
      <BrandStory />
      <Testimonials />
      <CtaSection />
    </main>
  );
}

function HeroSection() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-black pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-red/20 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        style={{ y: y1, opacity }}
        className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-brand-red/10 border border-brand-red/30 text-brand-red font-bold text-sm tracking-widest uppercase mb-6">
            The New Standard
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl md:text-8xl lg:text-9xl font-display font-black uppercase tracking-tighter leading-[0.85] mb-8"
        >
          NOT FOR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-neon">EVERYONE.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl font-medium mb-10"
        >
          Bold, unapologetic flavor crafted for those who refuse to blend in. 
          Experience the rebellion in every drop.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/flavors" className="w-full sm:w-auto">
            <Button size="lg" className="w-full">
              Shop Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link to="/locator" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full">
              <MapPin className="mr-2 w-5 h-5" /> Find Near You
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Floating Can Image (Simulated) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 1, type: "spring" }}
        className="absolute -bottom-20 md:-bottom-32 lg:-bottom-48 right-[-10%] md:right-[5%] lg:right-[10%] z-20 w-64 md:w-96 lg:w-[500px] pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1000&auto=format&fit=crop" 
          alt="Rebel Brew Can" 
          className="w-full h-auto object-contain drop-shadow-[0_0_50px_rgba(230,0,0,0.4)] mix-blend-screen"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </section>
  );
}

function MarqueeSection() {
  return (
    <div className="bg-brand-red py-4 overflow-hidden flex whitespace-nowrap border-y border-white/20">
      <motion.div 
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        className="flex items-center gap-8 text-2xl md:text-4xl font-display font-black uppercase tracking-widest"
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className="flex items-center gap-8">
            <span>STAY REBEL</span>
            <span className="text-brand-black">★</span>
            <span>ZERO COMPROMISE</span>
            <span className="text-brand-black">★</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function FeaturedProducts() {
  const products = [
    { id: 1, name: "Original Blood", flavor: "Cherry & Citrus", color: "from-red-600 to-red-900" },
    { id: 2, name: "Midnight Void", flavor: "Blackberry & Lime", color: "from-purple-600 to-gray-900" },
    { id: 3, name: "Neon Shock", flavor: "Electric Lemonade", color: "from-brand-neon to-pink-900" },
  ];

  return (
    <section className="py-32 bg-brand-black relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-4">
              Choose Your <br/><span className="text-brand-red">Weapon</span>
            </h2>
            <p className="text-gray-400 font-medium max-w-md">
              Our core lineup. No artificial nonsense, just pure, unadulterated flavor.
            </p>
          </div>
          <Link to="/flavors" className="hidden md:block mt-8 md:mt-0">
            <Button variant="outline">
              View All Flavors
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group relative rounded-3xl bg-brand-gray p-8 overflow-hidden border border-white/5 hover:border-brand-red/50 transition-colors"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              
              <Link to={`/flavors/${product.id}`} className="relative z-10 h-64 mb-8 flex items-center justify-center cursor-pointer">
                {/* Placeholder for 3D/Image */}
                <div className="w-32 h-48 bg-gradient-to-b from-white/10 to-white/5 rounded-xl border border-white/10 shadow-2xl group-hover:scale-110 transition-transform duration-500 flex items-center justify-center">
                  <span className="font-display font-black text-4xl text-white/20 -rotate-90 whitespace-nowrap">
                    {product.name}
                  </span>
                </div>
              </Link>

              <div className="relative z-10">
                <Link to={`/flavors/${product.id}`}>
                  <h3 className="text-2xl font-display font-bold uppercase mb-2 group-hover:text-brand-red transition-colors">{product.name}</h3>
                </Link>
                <p className="text-brand-red font-medium mb-6">{product.flavor}</p>
                <Button className="w-full group-hover:bg-brand-neon">Add to Cart - $24.99</Button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <Link to="/flavors" className="block md:hidden mt-8">
          <Button variant="outline" className="w-full">
            View All Flavors
          </Button>
        </Link>
      </div>
    </section>
  );
}

function BrandStory() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} className="py-32 bg-brand-gray relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[600px] rounded-3xl overflow-hidden">
            <motion.img 
              style={{ y, scale: 1.2 }}
              src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2000&auto=format&fit=crop" 
              alt="People partying with Rebel Brew" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
          </div>

          <div>
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-6">
              Born in the <br/><span className="text-brand-red">Underground</span>
            </h2>
            <div className="space-y-6 text-lg text-gray-300 font-medium">
              <p>
                We didn't start in a boardroom. We started in a garage, mixing flavors that the big corporations said were "too intense."
              </p>
              <p>
                They wanted safe. We wanted a riot in a can. Rebel Brew is the result of 10,000 failed experiments and one perfect formula.
              </p>
              <p className="text-white font-bold border-l-4 border-brand-red pl-4">
                "We don't follow trends. We bottle the rebellion."
              </p>
            </div>
            <Link to="/story" className="inline-block mt-10">
              <Button variant="outline">
                Read Our Story
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { id: 1, name: "Alex M.", text: "Finally a drink that doesn't taste like watered-down syrup. The kick is unreal.", rating: 5 },
    { id: 2, name: "Sarah J.", text: "Midnight Void is my new obsession. The aesthetic, the flavor, everything is 10/10.", rating: 5 },
    { id: 3, name: "Chris T.", text: "Switched from my usual energy drink and never looking back. Rebel Brew hits different.", rating: 5 },
  ];

  return (
    <section className="py-32 bg-brand-black">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-16">
          The <span className="text-brand-red">Cult</span> Following
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-brand-gray p-8 rounded-3xl text-left border border-white/5"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-brand-red text-brand-red" />
                ))}
              </div>
              <p className="text-lg font-medium mb-6">"{review.text}"</p>
              <p className="text-gray-400 font-bold uppercase tracking-wider text-sm">— {review.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="py-32 bg-brand-red relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }} />
      
      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
        <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-6 text-brand-black">
          Ready to Join?
        </h2>
        <p className="text-xl md:text-2xl font-bold text-brand-black/80 mb-10 max-w-2xl mx-auto">
          Sign up for the newsletter and get 15% off your first 12-pack. No spam, just the good stuff.
        </p>
        
        <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="flex-1 bg-brand-black text-white border-2 border-brand-black rounded-full px-6 py-4 focus:outline-none focus:border-white font-bold placeholder:text-gray-500"
          />
          <Button size="lg" className="bg-brand-black text-white hover:bg-white hover:text-brand-black shadow-none">
            Claim 15% Off
          </Button>
        </form>
      </div>
    </section>
  );
}
