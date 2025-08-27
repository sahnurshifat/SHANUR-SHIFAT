"use client";

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: 'Panda Mart 0.1', 
      description: 'E-commerce platform with modern UI/UX, shopping cart functionality, and responsive design.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      liveUrl: 'https://sahnurshifat.github.io/Panda-Mart0.1/',
      githubUrl: 'https://github.com/sahnurshifat/Panda-Mart0.1',
    },
    {
      title: 'Influencer Kits',
      description: 'Platform connecting influencers with brands, featuring profile management and collaboration tools.',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Vue.js', 'Firebase', 'Tailwind CSS'],
      liveUrl: 'https://sahnurshifat.github.io/Influencer-Kits/',
      githubUrl: 'https://github.com/sahnurshifat/Influencer-Kits',
    },
    {
      title: 'Sample Website',
      description: 'Modern business website with glassmorphism design, animations, and optimized performance.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Next.js', 'TypeScript', 'Framer Motion'],
      liveUrl: 'https://sahnurshifat.github.io/sample-website/',
      githubUrl: 'https://github.com/sahnurshifat/sample-website',
    },
    {
      title: 'World Cup 2022',
      description: 'Interactive dashboard for World Cup statistics, live scores, and match predictions.',
      image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['React', 'Chart.js', 'REST API'],
      liveUrl: 'https://sahnurshifat.github.io/Worldcup-2022/',
      githubUrl: 'https://github.com/sahnurshifat/Worldcup-2022',
    },
    {
      title: 'Being Human',
      description: 'Social impact platform promoting humanitarian causes with donation and volunteer features.',
      image: 'https://images.pexels.com/photos/339620/pexels-photo-339620.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Angular', 'Node.js', 'PostgreSQL'],
      liveUrl: 'https://sahnurshifat.github.io/BEING-HUMAN/',
      githubUrl: 'https://github.com/sahnurshifat/BEING-HUMAN',
    },
    {
      title: 'Portfolio',
      description: 'Personal portfolio website showcasing projects and skills with modern design and animations.',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      liveUrl: 'https://sahnurshifat.github.io/PORTFOLIO/',
      githubUrl: 'https://github.com/sahnurshifat/PORTFOLIO',
    },
    {
      title: 'Mission Xtreme',
      description: 'Adventure booking platform with real-time availability, payment integration, and user reviews.',
      image: 'https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['React', 'Stripe', 'Express', 'MongoDB'],
      liveUrl: 'https://sahnurshifat.github.io/Mission-Xtreme/',
      githubUrl: 'https://github.com/sahnurshifat/Mission-Xtreme',
    },
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-strong rounded-2xl overflow-hidden group hover:glow-purple transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <Button
                    size="sm"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 group/btn"
                    onClick={() => window.open(project.liveUrl, '_blank')}
                  >
                    <ExternalLink className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                    Live Demo
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 group/btn"
                    onClick={() => window.open(project.githubUrl, '_blank')}
                  >
                    <Github className="h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;