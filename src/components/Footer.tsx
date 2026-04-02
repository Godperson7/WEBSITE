import { Link } from "react-router-dom";
import { Instagram, Twitter, Youtube, ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";

export function Footer() {
  return (
    <footer className="bg-brand-gray pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center">
                <span className="font-display font-black text-xl italic text-white">R</span>
              </div>
              <span className="font-display font-black text-2xl tracking-tighter uppercase">
                Rebel<span className="text-brand-red">Brew</span>
              </span>
            </Link>
            <p className="text-gray-400 font-medium">
              Not for everyone. For you. The boldest flavor on the planet.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="font-display font-bold text-lg uppercase mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/flavors" className="text-gray-400 hover:text-brand-red transition-colors">All Flavors</Link></li>
              <li><Link to="/story" className="text-gray-400 hover:text-brand-red transition-colors">Our Story</Link></li>
              <li><Link to="/locator" className="text-gray-400 hover:text-brand-red transition-colors">Store Locator</Link></li>
              <li><Link to="/culture" className="text-gray-400 hover:text-brand-red transition-colors">Culture & Merch</Link></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="font-display font-bold text-lg uppercase mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-gray-400 hover:text-brand-red transition-colors">Contact Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-brand-red transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="text-gray-400 hover:text-brand-red transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-brand-red transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div>
            <h4 className="font-display font-bold text-lg uppercase mb-6">Join The Rebellion</h4>
            <p className="text-gray-400 mb-4">Get 15% off your first order and exclusive drops.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL" 
                className="bg-brand-black border border-white/20 rounded-full px-4 py-3 w-full focus:outline-none focus:border-brand-red text-sm font-medium"
              />
              <Button size="icon" type="submit" className="shrink-0">
                <ArrowRight className="w-5 h-5" />
              </Button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500 font-medium">
          <p>© {new Date().getFullYear()} Rebel Brew Co. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
