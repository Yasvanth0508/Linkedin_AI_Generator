import React from 'react';
import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <div className="text-center py-20 px-4">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight"
      >
        Generate LinkedIn Posts <br />
        <span className="text-gradient">with AI</span>
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10"
      >
        Turn ideas into professional LinkedIn posts instantly. 
        Connect your account, enter a topic, and let AI do the heavy lifting.
      </motion.p>
    </div>
  );
};
