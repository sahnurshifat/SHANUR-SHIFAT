"use client";

import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const About = () => {
  const viewCV = () => {
    // Open CV in new tab
    window.open('#', '_blank');
  };

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-8 md:p-12 glow"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Profile Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative w-64 h-64 mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full blur-lg opacity-30" />
                  <img
                    src="/Picsart_25-07-17_19-17-56-390.png"
                    alt="Shanur Alam Shifat"
                    className="relative z-10 w-full h-full object-cover rounded-full border-4 border-white/20"
                  />
                </div>
              </motion.div>

              {/* About Content */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <p className="text-lg leading-relaxed text-muted-foreground">
                  I am pursuing my Bachelor's in Computer Science and Engineering at the 
                  <span className="text-blue-400 font-semibold"> University of Scholars, Banani, Dhaka</span>. 
                  Passionate about web development, problem-solving, and creating impactful digital experiences.
                </p>
                
                <p className="text-lg leading-relaxed text-muted-foreground">
                  My journey in technology is driven by curiosity and a desire to build solutions 
                  that make a difference. I enjoy exploring new frameworks, solving complex problems, 
                  and continuously learning about emerging technologies.
                </p>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={viewCV}
                    className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-purple-500/25 transition-all duration-300 group"
                  >
                    <FileText className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                    View CV
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;