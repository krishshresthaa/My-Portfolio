import { motion } from "framer-motion";
import { useState } from "react";

const MarqueeRow = ({ skills, direction = "left", speed = 30 }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="flex w-full overflow-hidden whitespace-nowrap py-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="flex items-center gap-6 md:gap-8 pr-6 md:pr-8 w-max"
        animate={{ 
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"]
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
        style={{
          // Pause if hovered. framer-motion controls allow passing dynamic durations, 
          // or we can use animationPlayState approach, but Framer Motion v10+ automatically
          // supports CSS variable logic or we can just pause. 
          // An easier pausing technique in Framer Motion is just applying a very long duration or using css:
        }}
      >
        {/* We duplicate the array to create a seamless loop. 
            By moving exactly -50% of a container that holds 2 identical halves, it seamlessly loops. */}
        {[...skills, ...skills, ...skills, ...skills].map((skill, sIdx) => (
          <motion.div 
            key={sIdx} 
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className={`
              px-8 py-4 backdrop-blur-md rounded-full text-sm md:text-base font-semibold tracking-wider uppercase whitespace-nowrap cursor-none
              transition-colors duration-300 border
              ${sIdx % 2 === 0 
                ? 'bg-white/5 border-white/10 text-text-primary hover:border-accent hover:text-accent' 
                : 'bg-black/20 border-white/5 text-text-secondary hover:border-accent hover:text-white'
              }
            `}
          >
            {skill}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

const Skills = () => {
  const categories = [
    {
      name: "Programming",
      direction: "left",
      speed: 35,
      skills: ["Python", "JavaScript", "C", ".NET Framework", "HTML", "CSS", "React.js", "Node.js"]
    },
    {
      name: "Design & Media",
      direction: "right",
      speed: 45,
      skills: ["Adobe Photoshop", "Illustrator", "After Effects", "DaVinci Resolve", "3D Modeling", "Figma", "UI/UX"]
    },
    {
      name: "Core Expertise",
      direction: "left",
      speed: 40,
      skills: ["Robotics Instructor", "Front-End Dev", "Data Analysis", "Video Editing", "IT Integration", "Management", "Education"]
    }
  ];

  return (
    <section className="relative min-h-[80vh] w-full bg-bg-primary py-24 md:py-32 overflow-hidden flex flex-col justify-center transition-colors duration-500">
      
      <div className="relative z-10 w-full mb-16 px-6 md:px-32 max-w-6xl mx-auto flex flex-col md:pl-20">
        <motion.h2 
          className="text-text-primary transition-colors text-4xl md:text-5xl font-heading font-medium uppercase tracking-widest relative inline-block"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Arsenal
          <span className="block mt-4 w-16 h-[2px] bg-white transition-colors"></span>
        </motion.h2>
        <motion.p 
            className="text-text-tertiary mt-6 max-w-md text-sm md:text-base leading-relaxed"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
        >
            The software, languages, and disciplines I utilize to turn complex challenges into refined digital solutions.
        </motion.p>
      </div>

      {/* Marquee Rows */}
      <div className="flex flex-col gap-8 md:gap-12 relative w-full pt-8">
        {/* Subtle gradient fades on left and right edges for depth */}
        <div className="absolute top-0 bottom-0 left-0 w-16 md:w-48 bg-gradient-to-r from-bg-primary to-transparent z-20 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-16 md:w-48 bg-gradient-to-l from-bg-primary to-transparent z-20 pointer-events-none"></div>
        
        {categories.map((category, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, delay: idx * 0.2 }}
            className="flex flex-col"
          >
            {/* Optional Small Label for the row */}
            <div className="px-6 md:px-32 max-w-6xl mx-auto md:pl-20 w-full mb-2">
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-accent/80">
                {category.name}
              </span>
            </div>
            {/* The Infinite Track */}
            <MarqueeRow skills={category.skills} direction={category.direction} speed={category.speed} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
