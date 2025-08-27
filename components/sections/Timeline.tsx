"use client";

import { motion } from 'framer-motion';
import { GraduationCap, Award, Code, Trophy } from 'lucide-react';

const Timeline = () => {
  const timelineItems = [
    {
      year: '2023 - Present',
      title: 'Bachelor in Computer Science & Engineering',
      subtitle: 'University of Scholars, Banani, Dhaka',
      description: 'Currently pursuing my undergraduate degree with focus on software development, algorithms, and modern web technologies.',
      icon: GraduationCap,
      color: 'from-blue-400 to-cyan-400',
    },
    {
      year: '2023',
      title: 'Web Development Journey Begins',
      subtitle: 'Self-taught & Online Courses',
      description: 'Started learning web development with HTML, CSS, JavaScript, and modern frameworks like React.',
      icon: Code,
      color: 'from-purple-400 to-pink-400',
    },
    {
      year: '2023',
      title: 'First Web Projects',
      subtitle: 'Portfolio & Practice Projects',
      description: 'Built several practice projects including e-commerce sites, dashboards, and interactive web applications.',
      icon: Trophy,
      color: 'from-green-400 to-emerald-400',
    },
    {
      year: '2024',
      title: 'Advanced Skills Development',
      subtitle: 'Modern Frameworks & Tools',
      description: 'Expanded expertise in React, Next.js, TypeScript, and modern development tools and practices.',
      icon: Award,
      color: 'from-orange-400 to-red-400',
    },
  ];

  return (
    <section id="timeline" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Timeline & Achievements
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Desktop Timeline */}
          <div className="hidden md:block relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-400 to-purple-600 rounded-full" />

            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-strong rounded-2xl p-6 glow hover:glow-purple transition-all duration-300"
                  >
                    <div className={`flex items-center mb-3 ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                      <div className={`p-2 rounded-full bg-gradient-to-r ${item.color} ${index % 2 === 0 ? 'mr-3' : 'mr-3'}`}>
                        <item.icon className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-sm font-medium text-blue-400">{item.year}</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <h4 className="text-sm font-medium text-purple-400 mb-3">{item.subtitle}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                </div>

                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full border-4 border-background z-10" />
                <div className="w-5/12" />
              </motion.div>
            ))}
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden relative">
            <div className="absolute left-6 top-0 w-0.5 h-full bg-gradient-to-b from-blue-400 to-purple-600 rounded-full" />

            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative flex items-start mb-8 pl-16"
              >
                <div className="absolute left-4 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full border-2 border-background z-10 transform -translate-x-1/2" />
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass-strong rounded-xl p-4 w-full"
                >
                  <div className="flex items-center mb-3">
                    <div className={`p-2 rounded-full bg-gradient-to-r ${item.color} mr-3 flex-shrink-0`}>
                      <item.icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-xs font-medium text-blue-400">{item.year}</span>
                  </div>
                  <h3 className="text-base font-bold mb-1">{item.title}</h3>
                  <h4 className="text-xs font-medium text-purple-400 mb-2">{item.subtitle}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;