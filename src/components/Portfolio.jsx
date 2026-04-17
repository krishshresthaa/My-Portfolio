import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Portfolio = () => {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [bubbleImageIndex, setBubbleImageIndex] = useState(0);
  const navigate = useNavigate();

  // Mouse tracking for bubble effect
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const cursorXSpring = useSpring(mouseX, springConfig);
  const cursorYSpring = useSpring(mouseY, springConfig);

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX - 112); // Offset by half the width/height (224px / 2 = 112)
    mouseY.set(e.clientY - 112);
  };

  // Cycle different images inside the bubble when hovering
  useEffect(() => {
    let interval;
    if (hoveredProject !== null) {
      interval = setInterval(() => {
        setBubbleImageIndex((prev) => prev + 1);
      }, 1200); // Change image every 1.2s for a dynamic floating feel
    } else {
      setBubbleImageIndex(0);
    }
    return () => clearInterval(interval);
  }, [hoveredProject]);

  // Load Images (Kept intact to preserve paths)
  const workshopImages = Object.values(
    import.meta.glob('../assets/portfolio/workshop/*.{png,jpg,jpeg,webp,gif,PNG,JPG,JPEG,WEBP,GIF}', { eager: true, query: '?url', import: 'default' })
  );

  const graphicDesignImages = Object.values(
    import.meta.glob('../assets/portfolio/graphic-design/*.{png,jpg,jpeg,webp,gif,PNG,JPG,JPEG,WEBP,GIF}', { eager: true, query: '?url', import: 'default' })
  );

  const championshipImages = Object.values(
    import.meta.glob('../assets/portfolio/championship/*.{png,jpg,jpeg,webp,gif,PNG,JPG,JPEG,WEBP,GIF}', { eager: true, query: '?url', import: 'default' })
  );

  const fallbacks = [
    "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=200"
  ];

  const getMainImage = (arr, index) => arr.length > 0 ? arr[0] : fallbacks[index % fallbacks.length];
  
  // Use a different array for the inside bubble slideshow, preferring items beyond [0]
  const getSubImages = (arr) => arr.length > 1 ? arr.slice(1).concat(arr[0]) : (arr.length > 0 ? arr : fallbacks);

  const projects = [
    {
      name: "Robotics Curriculum",
      category: "Workshop",
      image: getMainImage(workshopImages, 0),
      gallery: getSubImages(workshopImages),
      route: "/works/gleamy-portfolio"
    },
    {
      name: "Brand Identity",
      category: "Graphic Design",
      image: getMainImage(graphicDesignImages, 1),
      gallery: getSubImages(graphicDesignImages),
      route: "/works/nfts-dashboard"
    },
    {
      name: "Championship UI",
      category: "Robotics",
      image: getMainImage(championshipImages, 2),
      gallery: getSubImages(championshipImages),
      route: "/works/phomi-collection"
    }
  ];

  return (
    <section 
      className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden py-24 md:py-32 px-6 md:px-12 bg-bg-primary transition-colors duration-500 cursor-default"
      onMouseMove={handleMouseMove}
    >
      {/* Floating Bubble Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-56 h-56 rounded-full pointer-events-none z-[100] flex items-center justify-center backdrop-blur-md overflow-hidden"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          boxShadow: hoveredProject !== null 
            ? "inset 0 0 30px rgba(255,255,255,0.4), inset 10px 0 50px rgba(255,107,44,0.3), 0 0 30px rgba(255,255,255,0.2)"
            : "none",
          border: hoveredProject !== null ? "1px solid rgba(255,255,255,0.6)" : "none",
          background: "transparent"
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: hoveredProject !== null ? 1 : 0,
          scale: hoveredProject !== null ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
      >
        <AnimatePresence>
          {hoveredProject !== null && (
            <motion.img 
              key={`${hoveredProject}-${bubbleImageIndex}`}
              src={projects[hoveredProject].gallery[bubbleImageIndex % projects[hoveredProject].gallery.length]}
              alt="Preview"
              className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-90"
              initial={{ scale: 1.15, opacity: 0, rotate: 5 }}
              animate={{ scale: 1, opacity: 0.9, rotate: 0 }}
              exit={{ scale: 0.95, opacity: 0, rotate: -5 }}
              transition={{ duration: 0.6 }}
            />
          )}
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/10 z-0"></div>
        <span className="relative z-10 text-white text-lg font-heading font-black uppercase tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] mix-blend-normal">
          View
        </span>
      </motion.div>

      {/* Background massive 'P' */}
      <motion.div
        className="absolute left-10 top-1/2 -translate-y-1/2 text-[45vw] font-heading font-medium leading-none text-outline select-none pointer-events-none opacity-[0.03] z-0"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 0.03, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        P
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">
        <motion.h2
          className="text-text-primary text-4xl md:text-5xl font-heading font-medium tracking-widest relative inline-block mb-16 uppercase ml-0 lg:ml-10"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Featured Works
          <span className="block mt-4 w-16 h-[2px] bg-accent"></span>
        </motion.h2>

        {/* Expanding Accordion Gallery */}
        <div className="w-full flex flex-col lg:flex-row gap-4 lg:gap-6 h-[600px] lg:h-[500px]">
          {projects.map((project, index) => {
            const isHovered = hoveredProject === index;
            // Determine flex basis for accordion effect
            // In lg view, row accordion; in small view, column accordion.
            const lgFlex = hoveredProject === null ? "1" : (isHovered ? "3" : "0.5");
            const baseFlex = hoveredProject === null ? "1" : (isHovered ? "2" : "0.5");

            return (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-3xl flex-none lg:flex-auto group border border-white/5 bg-[#0a0a0a]"
                style={{ cursor: "none" }}
                layout
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
                onClick={() => navigate(project.route)}
                animate={{
                  flex: window.innerWidth >= 1024 ? lgFlex : baseFlex,
                }}
              >
                {/* Image with Parallax & Dark Overlay */}
                <motion.div className="w-full h-full relative">
                  <motion.img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover origin-center"
                    animate={{
                      scale: isHovered ? 1.05 : 1.15,
                    }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
                </motion.div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-8 lg:p-10 flex flex-col justify-end pointer-events-none">
                  {/* Category Pill */}
                  <motion.div 
                    className="mb-4 overflow-hidden"
                  >
                     <motion.span 
                        className="inline-block px-4 py-1.5 border border-accent/50 text-accent text-xs uppercase tracking-widest font-semibold rounded-full backdrop-blur-md"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: isHovered ? 1 : 0.8, y: 0 }}
                        transition={{ duration: 0.4 }}
                     >
                        {project.category}
                     </motion.span>
                  </motion.div>

                  {/* Title with split reveal effect on hover */}
                  <div className="overflow-hidden">
                    <motion.h3 
                      className="text-white text-3xl lg:text-4xl font-heading font-medium leading-tight whitespace-normal md:whitespace-nowrap"
                      animate={{
                        y: isHovered ? 0 : 0, 
                        opacity: isHovered ? 1 : 0.6
                      }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                      {project.name}
                    </motion.h3>
                  </div>

                  {/* View Project Link inside hovered state */}
                  <div className="overflow-hidden h-10 mt-2">
                     <AnimatePresence>
                        {isHovered && (
                           <motion.div 
                              initial={{ y: 30, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: 30, opacity: 0 }}
                              transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
                              className="text-white text-sm uppercase tracking-widest font-semibold flex items-center gap-2"
                           >
                              <span className="w-8 h-[1px] bg-accent"></span>
                              Explore Project
                           </motion.div>
                        )}
                     </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
