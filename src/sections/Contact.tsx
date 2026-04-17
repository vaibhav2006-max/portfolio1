import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { useState } from 'react';
import confetti from 'canvas-confetti';
import { cn } from '../lib/utils';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#a855f7', '#ec4899']
      });
      
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'vaibhav@example.com', href: 'mailto:vaibhav@example.com' },
    { icon: Phone, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: MapPin, label: 'Location', value: 'Uttar Pradesh, India', href: '#' },
    { icon: Globe, label: 'Website', value: 'vaibhavmishra.dev', href: '#' },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase">Get in <span className="text-gradient">Touch</span></h2>
            <p className="text-lg md:text-xl text-muted-foreground font-light max-w-lg">
              Have a project in mind or just want to say hello? I'd love to hear from you. 
              Let's create something extraordinary together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass p-6 rounded-3xl group flex items-start space-x-4 hover:border-primary/50 transition-all"
              >
                <div className="p-3 rounded-2xl bg-secondary group-hover:bg-primary/10 transition-colors">
                  <info.icon size={24} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{info.label}</p>
                  <p className="text-sm font-semibold truncate max-w-[150px]">{info.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="flex items-center space-x-6 pt-6">
            <a href="#" className="p-4 glass rounded-full hover:text-primary transition-colors hover:scale-110"><Github size={24} /></a>
            <a href="#" className="p-4 glass rounded-full hover:text-primary transition-colors hover:scale-110"><Linkedin size={24} /></a>
            <a href="#" className="p-4 glass rounded-full hover:text-primary transition-colors hover:scale-110"><Mail size={24} /></a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="glass p-1 rounded-[40px] relative"
        >
          <div className="bg-background/50 rounded-[38px] p-8 md:p-12 backdrop-blur-2xl">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-2">Name</label>
                  <input required type="text" placeholder="Your Name" className="w-full bg-secondary/50 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-2">Email</label>
                  <input required type="email" placeholder="Your Email" className="w-full bg-secondary/50 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-2">Subject</label>
                <input required type="text" placeholder="What is this about?" className="w-full bg-secondary/50 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-2">Message</label>
                <textarea required rows={4} placeholder="Your message here..." className="w-full bg-secondary/50 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 transition-colors resize-none" />
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting || isSuccess}
                className={cn(
                  "w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300",
                  isSuccess ? "bg-emerald-500 text-white" : "bg-primary text-white hover:bg-primary/90 shadow-xl shadow-primary/20"
                )}
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : isSuccess ? (
                  "Message Sent Successfully!"
                ) : (
                  <>Send Message <Send size={20} /></>
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
