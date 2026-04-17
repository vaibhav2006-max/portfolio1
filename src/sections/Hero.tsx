import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import { MousePointer2, Code2, Globe, Cpu, Sparkles, ChevronDown } from 'lucide-react';

const Hero = () => {
  const floatingIcons = [
    { Icon: Code2, color: 'text-blue-500', top: '15%', left: '10%', delay: 0 },
    { Icon: Globe, color: 'text-purple-500', top: '25%', right: '15%', delay: 1 },
    { Icon: Cpu, color: 'text-emerald-500', bottom: '20%', left: '20%', delay: 2 },
    { Icon: Sparkles, color: 'text-yellow-500', bottom: '30%', right: '10%', delay: 3 },
  ];

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-20 px-6 md:px-12">
      {/* Background Aurora */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="aurora-gradient absolute top-0 left-0 w-full h-full opacity-30 dark:opacity-20 animate-pulse" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Floating Icons */}
      {floatingIcons.map(({ Icon, color, top, left, right, bottom, delay }, i) => (
        <motion.div
          key={i}
          className={`absolute hidden md:block ${color} opacity-40`}
          style={{ top, left, right, bottom }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay,
            ease: "easeInOut",
          }}
        >
          <Icon size={40} strokeWidth={1.5} />
        </motion.div>
      ))}

      {/* Hero Content */}
      <div className="z-10 text-center space-y-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass text-sm font-medium mb-4"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
          </span>
          <span className="text-muted-foreground">Available for new opportunities</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-black tracking-tight leading-none"
        >
          <span className="block mb-2">Vaibhav</span>
          <span className="text-gradient">Mishra</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-3xl font-medium text-muted-foreground h-12"
        >
          <Typewriter
            options={{
              strings: [
                'Frontend Developer',
                'MCA Student at GLA University',
                'UI Enthusiast',
                'React.js Specialist',
                'Creative Coder'
              ],
              autoStart: true,
              loop: true,
              deleteSpeed: 50,
              delay: 80,
            }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed"
        >
          Designing immersive digital experiences with modern code. 
          Transforming complex ideas into elegant, high-performance interfaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 pt-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 rounded-2xl bg-primary text-white font-bold text-lg overflow-hidden shadow-2xl shadow-primary/20"
          >
            <span className="relative z-10 flex items-center gap-2">
              Hire Me <MousePointer2 size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-2xl glass font-bold text-lg hover:bg-white/5 transition-colors"
          >
            Explore Work
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 text-muted-foreground opacity-50"
      >
        <span className="text-xs uppercase tracking-widest font-medium">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
