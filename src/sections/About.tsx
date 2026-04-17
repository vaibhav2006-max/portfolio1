import { motion } from 'framer-motion';
import { User, Code, Layout, Smartphone, Database, Github, Linkedin, Mail } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { cn } from '../lib/utils';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skills = [
    { name: 'HTML5', icon: Code, color: 'text-orange-500' },
    { name: 'CSS3', icon: Layout, color: 'text-blue-500' },
    { name: 'JavaScript', icon: Code, color: 'text-yellow-500' },
    { name: 'React.js', icon: Layout, color: 'text-cyan-500' },
    { name: 'Tailwind CSS', icon: Layout, color: 'text-sky-500' },
    { name: 'Bootstrap', icon: Layout, color: 'text-purple-500' },
    { name: 'Git & GitHub', icon: Github, color: 'text-white' },
    { name: 'UI/UX Design', icon: Layout, color: 'text-pink-500' },
    { name: 'API Integration', icon: Database, color: 'text-emerald-500' },
    { name: 'Responsive Design', icon: Smartphone, color: 'text-indigo-500' },
  ];

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Profile Card */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="glass p-1 rounded-3xl relative z-10 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-accent/20 animate-pulse" />
            <div className="bg-background/80 rounded-[22px] p-8 md:p-12 relative z-10 backdrop-blur-xl">
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-32 h-32 md:w-48 md:h-48 rounded-2xl bg-gradient-to-br from-primary to-accent p-1">
                  <div className="w-full h-full bg-secondary rounded-[14px] flex items-center justify-center overflow-hidden">
                    <User size={64} className="text-muted-foreground opacity-20" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Vaibhav Mishra</h3>
                  <p className="text-primary font-medium">Frontend Developer</p>
                  <p className="text-sm text-muted-foreground mt-2">MCA Student at GLA University</p>
                </div>
                <div className="flex items-center space-x-4">
                  <a href="#" className="p-2 glass rounded-full hover:text-primary transition-colors"><Github size={20} /></a>
                  <a href="#" className="p-2 glass rounded-full hover:text-primary transition-colors"><Linkedin size={20} /></a>
                  <a href="#" className="p-2 glass rounded-full hover:text-primary transition-colors"><Mail size={20} /></a>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 blur-3xl -z-10" />
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/20 blur-3xl -z-10" />
        </motion.div>

        {/* About Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Professional <span className="text-gradient">Story</span></h2>
            <div className="w-20 h-1.5 bg-primary rounded-full" />
          </div>
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
            I am a passionate MCA student at <span className="text-foreground font-medium">GLA University</span> with a deep love for frontend engineering. My journey is fueled by a desire to create digital experiences that are not only functional but also visually stunning and emotionally engaging.
          </p>
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
            Specializing in React.js and modern CSS, I focus on building high-performance, responsive interfaces that solve real-world problems with elegance and efficiency.
          </p>
          
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="glass p-6 rounded-2xl border-l-4 border-primary">
              <h4 className="text-3xl font-bold">MCA</h4>
              <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold mt-1">GLA University</p>
            </div>
            <div className="glass p-6 rounded-2xl border-l-4 border-accent">
              <h4 className="text-3xl font-bold">10+</h4>
              <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold mt-1">Projects Built</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Skills Sub-section */}
      <div id="skills" className="mt-32 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Tech <span className="text-gradient">Arsenal</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">My toolkit for crafting world-class digital experiences.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass group p-8 rounded-3xl flex flex-col items-center justify-center space-y-4 hover:border-primary/50 transition-all duration-300"
            >
              <div className={cn("p-4 rounded-2xl bg-secondary group-hover:bg-primary/10 transition-colors duration-300", skill.color)}>
                <skill.icon size={32} strokeWidth={1.5} />
              </div>
              <span className="font-semibold text-center">{skill.name}</span>
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
