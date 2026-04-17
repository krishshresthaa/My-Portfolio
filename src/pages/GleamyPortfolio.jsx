import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import Navigation from "../components/Navigation";

const GleamyPortfolio = () => {
  const navigate = useNavigate();

  const workshopImages = Object.values(
    import.meta.glob('../assets/portfolio/workshop/*.{png,jpg,jpeg,webp,gif,PNG,JPG,JPEG,WEBP,GIF}', { eager: true, query: '?url', import: 'default' })
  );

  const fallbacks = [
    "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=200",
  ];

  const getImage = (index) => workshopImages[index] || fallbacks[index % fallbacks.length];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary font-sans selection:bg-accent selection:text-white pb-20">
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

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="pt-32"
      >
        {/* HERO SECTION */}
        <section className="relative w-full flex flex-col items-center justify-center pt-24 pb-48 overflow-hidden">
          <motion.h1
            variants={itemVariants}
            className="text-[12vw] font-heading font-bold leading-none text-transparent tracking-tighter relative z-10"
            style={{ WebkitTextStroke: "2px rgba(255, 255, 255, 0.8)" }}
          >
            ROBOTICS
          </motion.h1>
          <motion.p variants={itemVariants} className="text-text-secondary mt-6 tracking-wide uppercase text-sm relative z-10">
            Education + Robotics — 2025-2026
          </motion.p>

          {/* Animated Diagonal Ticker */}
          <div className="absolute top-[45%] left-0 w-full -rotate-3 bg-[#111] border-y border-[#333] py-4 overflow-hidden z-0 pointer-events-none">
            <motion.div
              className="flex whitespace-nowrap gap-8 text-[#FF6B2C] font-heading uppercase text-xl font-bold tracking-widest"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
            >
              {[...Array(2)].map((_, i) => (
                <span key={i}>
                  ROBOTICS • IOT • STEM • AI • ML • ARDUINO • 3D-PRINTING • AEROSPACE •
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* INFO STRIP */}
        <section className="w-full max-w-7xl mx-auto px-6 mb-32">
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 border-t border-b border-text-primary/20 py-8 gap-6 text-sm">
            <div className="flex flex-col gap-2 relative md:border-r border-text-primary/20">
              <span className="text-text-secondary uppercase tracking-wider text-xs">Role</span>
              <span className="font-medium"> Instructor</span>
            </div>
            <div className="flex flex-col gap-2 relative md:border-r border-text-primary/20 pl-0 md:pl-6">
              <span className="text-text-secondary uppercase tracking-wider text-xs">Tools</span>
              <span className="font-medium">Arduino, 3D-PRINTING, AEROSPACE</span>
            </div>
            <div className="flex flex-col gap-2 relative md:border-r border-text-primary/20 pl-0 md:pl-6">
              <span className="text-text-secondary uppercase tracking-wider text-xs">Year</span>
              <span className="font-medium">2025</span>
            </div>
            <div className="flex flex-col gap-2 pl-0 md:pl-6">
              <span className="text-text-secondary uppercase tracking-wider text-xs">Type</span>
              <span className="font-medium">Education + Robotics</span>
            </div>
          </motion.div>
        </section>

        {/* DESCRIPTION SECTION */}
        <section className="w-full max-w-7xl mx-auto px-6 mb-32 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 flex justify-center md:justify-start">
            <motion.span variants={itemVariants} className="text-[8rem] md:text-[15rem] font-heading leading-none text-transparent" style={{ WebkitTextStroke: "1px rgba(255, 255, 255, 0.2)" }}>
              01
            </motion.span>
          </div>
          <div className="md:col-span-7 flex flex-col justify-center">
            <motion.h3 variants={itemVariants} className="text-[#FF6B2C] text-sm uppercase tracking-widest font-heading mb-6">
              WHAT I DO
            </motion.h3>
            <motion.p variants={itemVariants} className="text-xl md:text-2xl leading-relaxed text-text-secondary">
              Designed and delivered hands-on robotics workshops for students at Techspire Robotics Community, covering programming logic, hardware assembly, and problem-solving fundamentals.
            </motion.p>
          </div>
        </section>

        {/* IMAGE SECTION */}
        <section className="w-full max-w-7xl mx-auto px-6 mb-32 flex flex-col gap-10">
          <motion.div variants={itemVariants} className="w-full rounded-xl overflow-hidden border border-white/10 bg-[#0f0f0f] shadow-2xl p-4">
            <img src={getImage(0)} alt="Gleamy Mockup" className="w-full h-auto rounded-lg" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div variants={itemVariants} className="w-full rounded-xl overflow-hidden border border-white/10 bg-[#0f0f0f] shadow-2xl p-4">
              <img src={getImage(1)} alt="Gleamy Detail" className="w-full h-auto rounded-lg" />
            </motion.div>
            <motion.div variants={itemVariants} className="w-full rounded-xl overflow-hidden border border-white/10 bg-[#0f0f0f] shadow-2xl p-4">
              <img src={getImage(2)} alt="Gleamy Detail" className="w-full h-auto rounded-lg" />
            </motion.div>
          </div>
        </section>
      </motion.div>
    </div>
  );
};

export default GleamyPortfolio;
