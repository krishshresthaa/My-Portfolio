import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import Navigation from "../components/Navigation";

const NftsDashboard = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const graphicDesignImages = Object.values(
    import.meta.glob('../assets/portfolio/graphic-design/*.{png,jpg,jpeg,webp,gif,PNG,JPG,JPEG,WEBP,GIF}', { eager: true, query: '?url', import: 'default' })
  );

  const fallbacks = [
    "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&q=80&w=200",
  ];

  const getImage = (index) => graphicDesignImages[index] || fallbacks[index % fallbacks.length];

  const heroY = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <div ref={containerRef} className="min-h-screen bg-bg-primary text-text-primary font-sans selection:bg-accent selection:text-white pb-20">
      <Navigation />
      {/* Back Button */}
      <motion.button
        onClick={() => navigate(-1)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="fixed bottom-6 left-6 md:bottom-10 md:left-10 z-50 bg-bg-primary/80 backdrop-blur-md px-4 py-2 md:px-0 md:py-0 md:bg-transparent md:backdrop-blur-none border border-text-primary/10 md:border-transparent rounded-full text-text-primary hover:text-accent transition-colors text-xs md:text-sm font-medium tracking-widest uppercase flex items-center gap-2 group cursor-pointer"
      >
        <span className="w-8 h-[1px] bg-white group-hover:bg-[#FF6B2C] group-hover:-translate-x-2 transition-all"></span>
        Back
      </motion.button>

      {/* Hero Section */}
      <section className="w-full relative pt-32 px-6 md:px-12 flex flex-col items-center">
        <motion.div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center pb-20 pt-10">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#FF6B2C] font-heading text-sm sm:text-base tracking-[0.3em] uppercase mb-6"
          >
            Brand Identity Project
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] xl:text-[12rem] font-heading font-black tracking-tighter uppercase leading-[0.85] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40"
          >
            Graphic <br/> Design
          </motion.h1>
        </motion.div>

        {/* Hero Image Full Width */}
        <motion.div 
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
           className="w-full max-w-[95%] xl:max-w-[90%] relative -mt-10 md:-mt-20 z-10 shadow-3xl"
        >
          <img 
            src={getImage(0)} 
            alt="Hero Cover" 
            className="w-full h-auto rounded-[2rem] md:rounded-[3rem] object-contain" 
          />
        </motion.div>
      </section>

      {/* Brief & Details Section */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-12 py-32 grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
        
        {/* Sticky Details Left Column */}
        <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-12 static md:sticky top-32 h-fit">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col gap-2"
          >
            <span className="text-text-tertiary text-xs font-semibold tracking-widest uppercase">Client</span>
            <span className="text-lg font-medium">Gleamy Creative</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col gap-2"
          >
            <span className="text-text-tertiary text-xs font-semibold tracking-widest uppercase">Role</span>
            <span className="text-lg font-medium">Lead Designer</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col gap-2"
          >
            <span className="text-text-tertiary text-xs font-semibold tracking-widest uppercase">Tools</span>
            <span className="text-lg font-medium">Figma, Adobe Suite</span>
          </motion.div>
        </div>

        {/* Narrative Right Column */}
        <div className="md:col-span-8 lg:col-span-9 flex flex-col gap-16 lg:pl-10 border-l border-text-primary/10 pl-6 md:pl-0 md:border-none">
           <motion.p 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="text-2xl md:text-4xl lg:text-5xl leading-tight font-heading font-medium tracking-tight text-text-secondary"
           >
             The objective was to create a complete brand identity that merges technical precision with creative fluidity. 
           </motion.p>

           <motion.p 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.1 }}
             className="text-lg md:text-xl text-text-secondary leading-relaxed font-light max-w-3xl"
           >
             We developed a comprehensive design system—from logomark exploration and typography pairing to a definitive black and orange color palette. The result is a bold, modern visual language equipped for full digital and print presence.
           </motion.p>
        </div>
      </section>

      {/* Grid Showcase Images */}
      <section className="w-full max-w-[95%] xl:max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pb-32">
         {[1, 2, 3].map((idx) => (
           <motion.div
             key={idx}
             initial={{ opacity: 0, y: 50 }}
             whileInView={{ opacity: 1, y: 0 }}
             whileHover={{ y: -15, scale: 1.02, boxShadow: "0px 30px 60px rgba(255, 107, 44, 0.15)" }}
             viewport={{ once: true, margin: "-50px" }}
             transition={{ duration: 0.5, ease: "easeOut" }}
             className="w-full h-auto rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-2xl bg-bg-secondary cursor-pointer"
           >
             <motion.img 
               whileHover={{ scale: 1.05 }}
               transition={{ duration: 0.5 }}
               src={getImage(idx)} 
               alt={`Showcase ${idx}`} 
               className="w-full h-full object-cover aspect-[4/5] md:aspect-auto" 
             />
           </motion.div>
         ))}
      </section>
    </div>
  );
};
export default NftsDashboard;
