import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award, Rocket, Code, Github, Star, Coffee } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const timeline = [
    {
      type: 'education',
      title: 'MCA - Master of Computer Applications',
      organization: 'GLA University, Mathura',
      period: '2024 - Present',
      description: 'Specializing in Computer Science and Application Development. Maintaining strong academic performance and leading frontend initiatives.',
      icon: GraduationCap,
      color: 'text-blue-500',
    },
    {
      type: 'experience',
      title: 'Aspiring Frontend Developer',
      organization: 'Self-Employed / Freelance',
      period: '2023 - Present',
      description: 'Building high-performance web applications using React, Tailwind CSS, and Framer Motion. Focused on creating immersive user experiences.',
      icon: Code,
      color: 'text-purple-500',
    },
    {
      type: 'certification',
      title: 'Advanced Web Development Certification',
      organization: 'Online Platforms',
      period: '2023',
      description: 'Completed comprehensive courses on React.js, UI/UX Design Principles, and modern frontend architectures.',
      icon: Award,
      color: 'text-emerald-500',
    },
  ];

  const stats = [
    { label: 'Projects Completed', value: 10, icon: Rocket, suffix: '+' },
    { label: 'Technologies Learned', value: 15, icon: Code, suffix: '+' },
    { label: 'GitHub Contributions', value: 500, icon: Github, suffix: '+' },
    { label: 'Coffee Cups', value: 1200, icon: Coffee, suffix: '' },
  ];

  return (
    <section id="experience" className="py-24 md:py-32 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Timeline */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">Journey & <span className="text-gradient">Growth</span></h2>
              <p className="text-muted-foreground">My academic and professional evolution as a developer.</p>
            </div>

            <div ref={ref} className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary/30 before:to-transparent">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  {/* Dot */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary/50 bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <item.icon size={20} className={item.color} />
                  </div>
                  
                  {/* Content */}
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-3xl hover:border-primary/50 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-primary">{item.period}</span>
                      <item.icon size={16} className="text-muted-foreground opacity-30" />
                    </div>
                    <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                    <p className="text-sm font-medium text-muted-foreground mb-4">{item.organization}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats & More */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">The <span className="text-gradient">Numbers</span></h2>
              <p className="text-muted-foreground">Quantifying my passion and dedication to coding.</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="glass p-8 rounded-3xl text-center space-y-4 hover:border-accent/50 transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-secondary mx-auto flex items-center justify-center text-accent">
                    <stat.icon size={24} />
                  </div>
                  <div className="space-y-1">
                    <motion.h4
                      className="text-4xl font-black tracking-tighter"
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : {}}
                      transition={{ duration: 2 }}
                    >
                      {stat.value}{stat.suffix}
                    </motion.h4>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="glass p-8 rounded-3xl relative overflow-hidden group"
            >
              <div className="relative z-10 flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 p-4 flex items-center justify-center text-white shrink-0">
                  <Star size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Top Contributor</h4>
                  <p className="text-muted-foreground text-sm">Recognized for frontend excellence in university hackathons and open-source contributions.</p>
                </div>
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl group-hover:bg-yellow-500/20 transition-all" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
