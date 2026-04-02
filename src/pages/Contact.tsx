import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Contact() {
  const faqs = [
    { question: "Where do you ship?", answer: "We currently ship to the US, Canada, UK, and select countries in the EU. Check our shipping page for the full list." },
    { question: "Are your drinks vegan?", answer: "Yes. 100% vegan, cruelty-free, and packed with rebellion." },
    { question: "How much caffeine is in a can?", answer: "Our core lineup contains 300mg of caffeine per 16oz can. Phantom Zero contains 200mg." },
    { question: "Can I sell Rebel Brew in my store?", answer: "Absolutely. Fill out the wholesale contact form below and our distribution team will reach out." },
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-6">
            Hit Us <span className="text-brand-red">Up</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Got a question, complaint, or just want to tell us how much you love the brew? We're listening.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-brand-gray p-8 md:p-12 rounded-3xl border border-white/5"
          >
            <h2 className="text-3xl font-display font-bold uppercase mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Name</label>
                  <input type="text" className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Email</label>
                  <input type="email" className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red text-white" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Subject</label>
                <select className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red text-white appearance-none">
                  <option>General Inquiry</option>
                  <option>Order Issue</option>
                  <option>Wholesale</option>
                  <option>Press / Collab</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Message</label>
                <textarea rows={5} className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-red text-white resize-none"></textarea>
              </div>
              <Button className="w-full" size="lg">
                Send Message <Send className="w-5 h-5 ml-2" />
              </Button>
            </form>
          </motion.div>

          {/* FAQs */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-3xl font-display font-bold uppercase mb-8">Frequently Asked</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-brand-gray border border-white/5 rounded-2xl overflow-hidden">
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                  >
                    <span className="font-display font-bold text-lg">{faq.question}</span>
                    {openFaq === i ? <Minus className="w-5 h-5 text-brand-red shrink-0" /> : <Plus className="w-5 h-5 text-brand-red shrink-0" />}
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mt-2">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 bg-brand-red/10 border border-brand-red/20 rounded-3xl text-center">
              <h3 className="font-display font-bold text-2xl uppercase mb-2 text-brand-red">Still need help?</h3>
              <p className="text-gray-300 mb-6">Our support team is available 24/7. We usually respond within 2 hours.</p>
              <a href="mailto:support@rebelbrew.com" className="text-white font-bold hover:text-brand-red transition-colors text-lg">
                support@rebelbrew.com
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
