import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Instagram, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-24 pb-12 px-6 md:px-12 overflow-hidden border-t border-white/5">
      {/* Wave Border Decorator */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="space-y-6 text-center md:text-left">
            <a href="#" className="text-3xl font-black tracking-tighter">
              VM<span className="text-primary">.</span>
            </a>
            <p className="text-muted-foreground max-w-sm font-light">
              Designing immersive digital experiences with modern code. 
              Always open to collaborating on innovative projects.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Navigation</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="hover:text-primary transition-colors text-sm font-medium">About</a></li>
                <li><a href="#skills" className="hover:text-primary transition-colors text-sm font-medium">Skills</a></li>
                <li><a href="#projects" className="hover:text-primary transition-colors text-sm font-medium">Projects</a></li>
                <li><a href="#experience" className="hover:text-primary transition-colors text-sm font-medium">Experience</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Socials</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-primary transition-colors text-sm font-medium">GitHub</a></li>
                <li><a href="#" className="hover:text-primary transition-colors text-sm font-medium">LinkedIn</a></li>
                <li><a href="#" className="hover:text-primary transition-colors text-sm font-medium">Twitter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors text-sm font-medium">Instagram</a></li>
              </ul>
            </div>
            <div className="hidden md:block space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Contact</h4>
              <ul className="space-y-2">
                <li className="text-sm font-medium">vaibhav@example.com</li>
                <li className="text-sm font-medium">+91 98765 43210</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-8">
          <div className="flex items-center space-x-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram size={20} /></a>
          </div>

          <p className="text-sm text-muted-foreground font-medium">
            © 2026 Built with ❤️ by <span className="text-primary">Vaibhav Mishra</span>
          </p>

          <motion.button
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="p-4 glass rounded-full hover:bg-primary hover:text-white transition-all shadow-xl shadow-black/10"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>

      {/* Background Decorator */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/5 blur-[120px] rounded-full -z-10" />
    </footer>
  );
};

export default Footer;
