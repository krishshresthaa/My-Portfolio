import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import Navigation from "../components/Navigation";

const PhomiCollection = () => {
  const navigate = useNavigate();

  const championshipImages = Object.values(
    import.meta.glob('../assets/portfolio/championship/*.{png,jpg,jpeg,webp,gif,PNG,JPG,JPEG,WEBP,GIF}', { eager: true, query: '?url', import: 'default' })
  );

  const fallbacks = [
    "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=200"
  ];

  const getImage = (index) => championshipImages[index] || fallbacks[index % fallbacks.length];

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
      >
        {/* HERO SECTION */}
        <section className="relative w-full h-[90vh] flex flex-col items-center justify-center overflow-hidden">
          {/* Background Cover Image with Dark Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src={getImage(0)}
              alt="Phomi Collection Cover"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
          </div>

          <div className="relative z-10 flex flex-col items-center text-center px-6 mt-16">
            <motion.span variants={itemVariants} className="text-[#FF6B2C] uppercase tracking-[0.3em] text-xs md:text-sm mb-6 font-medium">
              THE JOURNEY — 2023-2026
            </motion.span>
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-8xl lg:text-[7rem] font-heading font-medium tracking-tighter text-white">
              ROBOTICS CHAMPIONSHIP
            </motion.h1>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <span className="text-text-tertiary text-xs uppercase tracking-widest absolute -top-8">Scroll</span>
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-3 h-3 rounded-full bg-[#FF6B2C] shadow-[0_0_15px_rgba(255,107,44,0.6)]"
            />
          </motion.div>
        </section>

        {/* INFO STRIP */}
        <section className="w-full max-w-5xl mx-auto px-6 py-16">
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm md:text-base text-text-secondary"
          >
            <span className="flex items-center gap-2"><span className="text-text-tertiary uppercase text-xs mr-1">Role</span> Pilot</span>
            <span className="text-[#FF6B2C] text-[10px]">●</span>
            <span className="flex items-center gap-2"><span className="text-text-tertiary uppercase text-xs mr-1">Team</span> Alpha</span>
            <span className="text-[#FF6B2C] text-[10px]">●</span>
            <span className="flex items-center gap-2"><span className="text-text-tertiary uppercase text-xs mr-1">Year</span> 2025-2026</span>
            <span className="text-[#FF6B2C] text-[10px]">●</span>
            <span className="flex items-center gap-2"><span className="text-text-tertiary uppercase text-xs mr-1">Type</span> Robotics Competition</span>
          </motion.div>
        </section>

        {/* DESCRIPTION SECTION */}
        <section className="w-full max-w-7xl mx-auto px-6 mb-32 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 relative flex flex-col justify-start pt-4">
            <motion.span variants={itemVariants} className="text-[#FF6B2C] text-sm uppercase tracking-widest font-heading mb-4 inline-block relative z-10">
              THE STORY
            </motion.span>
            <motion.div
              variants={itemVariants}
              className="absolute -top-10 left-0 text-[7rem] md:text-[12rem] font-heading font-medium leading-none text-transparent z-0 pointer-events-none"
              style={{ WebkitTextStroke: "1px rgba(255, 255, 255, 0.15)" }}
            >
              03
            </motion.div>
          </div>
          <div className="md:col-span-7 flex flex-col justify-center relative z-10">
            <motion.p variants={itemVariants} className="text-xl md:text-2xl leading-relaxed text-text-secondary font-light">
              Over the past years, I've competed in robotics championships
              across Nepal and India — winning 1st place at 10+ competitions,
              representing my institution, and pushing the boundaries of
              what's possible with hardware, code, and creativity. From
              national tech carnivals to IIT Roorkee's Cognizance, every
              competition has sharpened my skills and fueled my passion
              for robotics and technology.
            </motion.p>
          </div>
        </section>

        {/* IMAGE SECTION - Masonry Grid */}
        <section className="w-full max-w-7xl mx-auto px-6 mb-32">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.15 }}
                className="break-inside-avoid relative overflow-hidden rounded-lg bg-bg-secondary border border-transparent hover:border-[#FF6B2C] transition-colors duration-300 group cursor-pointer"
              >
                <img
                  src={getImage(i + 1)}
                  alt={`Phomi Collection Detail ${i}`}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </motion.div>
            ))}
          </div>
        </section>
      </motion.div>
    </div>
  );
};
export default PhomiCollection;
