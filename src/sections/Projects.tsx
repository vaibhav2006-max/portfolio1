import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles, Cloud, CheckSquare, Calculator, ShoppingCart } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      title: 'AI Portfolio Website',
      description: 'A premium, AI-driven portfolio with cinematic animations and modern design patterns.',
      icon: Sparkles,
      color: 'from-purple-500 to-indigo-500',
      tags: ['React', 'Framer Motion', 'Tailwind'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Weather App',
      description: 'Real-time weather application with beautiful visual data representation and dynamic backgrounds.',
      icon: Cloud,
      color: 'from-blue-500 to-cyan-500',
      tags: ['React', 'OpenWeather API', 'CSS3'],
      github: '#',
      demo: '#',
    },
    {
      title: 'To-Do SaaS App',
      description: 'A productivity powerhouse with drag-and-drop, priority management, and persistence.',
      icon: CheckSquare,
      color: 'from-emerald-500 to-teal-500',
      tags: ['React', 'Redux', 'Node.js'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Modern Calculator',
      description: 'A sleek, glassmorphic calculator with advanced functions and smooth UI transitions.',
      icon: Calculator,
      color: 'from-orange-500 to-amber-500',
      tags: ['JavaScript', 'HTML5', 'Glassmorphism'],
      github: '#',
      demo: '#',
    },
    {
      title: 'E-commerce UI',
      description: 'Luxury shopping experience with micro-interactions and smooth navigation flow.',
      icon: ShoppingCart,
      color: 'from-pink-500 to-rose-500',
      tags: ['React', 'Stripe', 'Framer Motion'],
      github: '#',
      demo: '#',
    },
  ];

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12 bg-secondary/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 space-y-8 md:space-y-0">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase">Featured <span className="text-gradient">Work</span></h2>
            <p className="text-lg md:text-xl text-muted-foreground font-light">A selection of my most impactful and creative digital solutions.</p>
          </div>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#"
            className="px-8 py-4 rounded-2xl glass font-bold text-lg border-primary/20 hover:border-primary transition-all"
          >
            View All Projects
          </motion.a>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              whileHover={{ y: -15 }}
              className="group relative h-[500px] overflow-hidden rounded-[40px] glass border-white/10"
            >
              {/* Card Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
              
              <div className="relative h-full p-10 flex flex-col justify-between z-10">
                <div className="space-y-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.color} p-4 flex items-center justify-center text-white shadow-lg shadow-black/10`}>
                    <project.icon size={32} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-secondary/50 text-xs font-semibold uppercase tracking-widest text-muted-foreground border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-4 pt-8 border-t border-white/5">
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    href={project.github}
                    className="p-3 glass rounded-full hover:bg-white/10 transition-colors"
                  >
                    <Github size={20} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    href={project.demo}
                    className="flex-1 px-6 py-3 glass rounded-2xl flex items-center justify-center gap-2 font-bold hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    Live Demo <ExternalLink size={18} />
                  </motion.a>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/20 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
