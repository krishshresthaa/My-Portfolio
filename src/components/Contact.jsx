import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="relative min-h-[70vh] flex flex-col justify-center overflow-hidden py-24 md:py-32 px-6 md:px-32 bg-bg-secondary transition-colors duration-500">
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:pl-20 gap-16">
        
        {/* Left Side: Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-8">
          <motion.h2 
            className="text-text-primary text-5xl md:text-7xl font-heading font-medium tracking-tight"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Let's create <br/>
            <span className="text-text-secondary">together.</span>
          </motion.h2>
          
          <motion.p 
            className="text-text-secondary text-lg max-w-md"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            I'm currently available for freelance work and full-time opportunities. Drop me a line if you're interested in collaborating.
          </motion.p>
        </div>

        {/* Right Side: Links */}
        <div className="w-full md:w-1/2 flex flex-col items-start gap-10">
          <motion.div 
            className="flex flex-col gap-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="text-text-tertiary text-sm uppercase tracking-widest font-semibold">Email</span>
            <a href="mailto:krishshrestha068@gmail.com" className="text-text-primary text-2xl md:text-3xl hover:text-accent transition-colors font-heading relative group">
              krishshrestha068@gmail.com
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300"></span>
            </a>
          </motion.div>

          <motion.div 
            className="flex flex-col gap-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <span className="text-text-tertiary text-sm uppercase tracking-widest font-semibold">Phone</span>
            <a href="tel:9863532411" className="text-text-primary text-2xl md:text-3xl hover:text-accent transition-colors font-heading relative group">
              +977 9863532411
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300"></span>
            </a>
          </motion.div>

          <motion.div 
            className="flex flex-col gap-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <span className="text-text-tertiary text-sm uppercase tracking-widest font-semibold">Social</span>
            <div className="flex gap-4 md:gap-6 flex-wrap mt-1">
              <a href="https://www.linkedin.com/in/krish-shrestha-312568286" target="_blank" rel="noreferrer" className="text-text-primary text-2xl md:text-3xl hover:text-accent transition-colors font-heading relative group">
                LinkedIn
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="https://www.instagram.com/_krish_shrestha10?igsh=MWt6c29rZXUxbmg0MA==" target="_blank" rel="noreferrer" className="text-text-primary text-2xl md:text-3xl hover:text-accent transition-colors font-heading relative group">
                Instagram
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="https://www.facebook.com/share/1CeUvEMvzt/" target="_blank" rel="noreferrer" className="text-text-primary text-2xl md:text-3xl hover:text-accent transition-colors font-heading relative group">
                Facebook
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300"></span>
              </a>
            </div>
          </motion.div>

          <motion.button 
            className="mt-8 bg-accent text-white px-10 py-4 font-semibold tracking-widest uppercase hover:bg-text-primary hover:text-bg-primary transition-colors rounded-full"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Get In Touch
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
