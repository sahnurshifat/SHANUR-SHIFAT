"use client";

import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Github, Twitter } from 'lucide-react';

const SocialLinks = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/share/1AwiSAYrqc/',
      color: 'hover:text-blue-600',
      glow: 'hover:glow',
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/shifat_sahnur',
      color: 'hover:text-pink-500',
      glow: 'hover:glow-pink',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/in/shanur-shifat-224a4433a',
      color: 'hover:text-blue-500',
      glow: 'hover:glow',
    },
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/sahnurshifat',
      color: 'hover:text-gray-400',
      glow: 'hover:glow',
    },
    {
      name: 'X (Twitter)',
      icon: Twitter,
      url: 'https://x.com/shanurshifat',
      color: 'hover:text-blue-400',
      glow: 'hover:glow',
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Connect With Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-6"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                viewport={{ once: true }}
                className={`glass rounded-full p-4 transition-all duration-300 group ${social.glow}`}
              >
                <social.icon className={`h-8 w-8 transition-colors duration-300 ${social.color}`} />
                <span className="sr-only">{social.name}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SocialLinks;