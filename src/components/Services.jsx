import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Individual Bento Card Component with Spotlight Effect
const BentoCard = ({ title, description, className, index }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
      className={`group relative overflow-hidden rounded-3xl border border-text-primary/10 bg-bg-secondary p-8 md:p-10 hover:border-text-primary/20 transition-all duration-500 ${className}`}
      onMouseMove={handleMouseMove}
    >
      {/* Dynamic Hover Spotlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 107, 44, 0.1),
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="relative z-10 flex flex-col h-full justify-between gap-12">
        <div className="flex flex-col gap-4">
          <h3 className="text-text-primary text-3xl md:text-3xl font-heading font-medium tracking-wide">
            {title}
          </h3>
          <p className="text-text-secondary text-sm md:text-[0.95rem] leading-relaxed max-w-[90%]">
            {description}
          </p>
        </div>
        
        <div className="flex w-full justify-end">
          <a
            href="#"
            className="flex items-center justify-center w-12 h-12 rounded-full border border-text-primary/10 group-hover:border-accent group-hover:bg-accent text-text-primary transition-all duration-300"
          >
            <ArrowUpRight className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      title: "Graphic Design.",
      description: "From concepts to final visuals, I create designs that are both eye-catching and impactful. Tools: Adobe Illustrator, Photoshop.",
      className: "md:col-span-2 md:row-span-2 min-h-[350px]"
    },
    {
      title: "Robotics Instruction.",
      description: "Guiding students through hands-on STEM learning with clarity and passion at Techspire.",
      className: "md:col-span-1 md:row-span-1 min-h-[250px]"
    },
    {
      title: "Video Editing.",
      description: "Crafting compelling motion graphics using DaVinci Resolve and After Effects.",
      className: "md:col-span-1 md:row-span-1 min-h-[250px]"
    }
  ];

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden py-24 md:py-32 px-6 md:px-32 bg-bg-primary transition-colors duration-500">
      
      {/* Background massive 'S' */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 text-[55vw] font-heading font-bold leading-none text-outline select-none pointer-events-none opacity-[0.03]"
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 0.03, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        S
      </motion.div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col md:pl-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <motion.h2
            className="text-text-primary text-4xl md:text-5xl font-heading font-medium tracking-widest relative inline-block uppercase"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            Capabilities
            <span className="block mt-4 w-16 h-[2px] bg-accent transition-colors"></span>
          </motion.h2>
          
          <motion.p 
            className="text-text-secondary max-w-sm text-sm"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            A multi-disciplinary approach to digital creation, bridging the gap between design aesthetics and technical engineering.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 w-full">
          {services.map((service, index) => (
            <BentoCard 
              key={index} 
              index={index} 
              title={service.title} 
              description={service.description} 
              className={service.className} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
