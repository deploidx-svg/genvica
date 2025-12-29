import { motion } from "framer-motion";
import logo from "@assets/Untitled_(3)_1767008376997.png";

export function Hero() {
  return (
    <section className="relative w-full bg-linear-to-b from-blue-50 via-blue-50/40 to-white pt-12 pb-20 px-4 md:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-8 relative z-10">
        
        {/* Brand Logo - Removed duplicate since it's in Navbar now, or kept small for hero impact */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-2"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-blue-100 shadow-sm">
             <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
             <span className="text-xs font-bold text-blue-900 tracking-widest uppercase">Certified Excellence</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold text-primary tracking-tight max-w-4xl"
        >
          Trusted Pharmaceutical Solutions for <span className="text-secondary">Everyday Healthcare</span>
        </motion.h1>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
        >
          Discover our range of high-quality formulations including Tablets, Syrups, Capsules, and specialized healthcare solutions designed for your well-being.
        </motion.p>

        {/* CTA Button */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-4"
        >
          <button 
            onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary hover:bg-blue-900 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-lg"
          >
            Explore Our Medicines
          </button>
        </motion.div>
      </div>

      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute top-40 -left-20 w-72 h-72 bg-pink-100 rounded-full blur-3xl opacity-50"></div>
      </div>
    </section>
  );
}
