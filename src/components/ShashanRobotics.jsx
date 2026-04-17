import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

const Counter = ({ from, to, suffixClassName, suffix }) => {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: "0px" });

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration: 2,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value);
          }
        },
      });
      return () => controls.stop();
    }
  }, [from, to, inView]);

  return (
    <div className="flex items-end">
      <span ref={nodeRef} />
      {suffix && <span className={suffixClassName}>{suffix}</span>}
    </div>
  );
};

const ShashanRobotics = () => {
  const sectionRef = useRef(null);
  
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const focusAreas = [
    { name: "Robotics", icon: "⚙" },
    { name: "AI", icon: "🤖" },
    { name: "IoT", icon: "📡" },
    { name: "Aeronautics", icon: "✈" },
  ];

  return (
    <section 
      id="shashan-robotics" 
      ref={sectionRef}
      className="relative w-full min-h-screen bg-bg-primary overflow-hidden py-24 md:py-32 flex items-center border-y border-text-primary/10 transition-colors duration-500"
    >
      {/* Decorative Diagonal Ribbon */}
      <div className="absolute top-0 left-0 w-[200%] h-[1px] bg-accent origin-top-left rotate-[15deg] opacity-20 pointer-events-none z-0"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full flex gap-8 lg:gap-16 relative z-10">
        
        {/* LEFT COLUMN: Vertical Decorative Text */}
        <div className="hidden lg:flex flex-col items-center justify-center pt-10">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-[120px] font-heading font-black leading-none text-transparent opacity-20 select-none !writing-mode-vertical-rl rotate-180 tracking-widest uppercase"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.8)", writingMode: "vertical-rl" }}
          >
            SHASHAN
          </motion.div>
        </div>

        {/* MIDDLE/MAIN COLUMN: Content */}
        <motion.div 
          className="flex-1 max-w-2xl flex flex-col justify-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px" }}
        >
          {/* Top Label Row */}
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 mb-8">
            <span className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-accent border border-accent rounded-full">
              Executive Director
            </span>
            <span className="text-text-secondary text-sm tracking-wide">
              Shashan Robotics & Infotech
            </span>
          </motion.div>

          {/* Heading */}
          <div className="mb-8 font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
            <motion.div variants={fadeInUp} className="text-text-primary">Making Nepal</motion.div>
            <motion.div variants={fadeInUp} className="text-text-primary">A Force In</motion.div>
            <motion.div variants={fadeInUp} className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.9)" }}>Global Robotics.</motion.div>
          </div>

          {/* Vision Text */}
          <motion.p variants={fadeInUp} className="text-text-secondary text-base leading-[1.8] max-w-[520px] mb-12">
            Founded with the vision of making Nepal a force in global robotics,
            Shashan Robotics is more than a competition team — we are a STEM
            education movement. We actively train and mentor students across
            Nepal, with a long-term goal of reaching 500+ young innovators.
            Our team is composed of dedicated engineers, developers, and
            designers committed to excellence in robotics, artificial
            intelligence, IoT, and aeronautics.
          </motion.p>

          {/* Stats Row */}
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-y-8 mb-12">
            <div className="flex-1 min-w-[120px]">
              <div className="text-3xl md:text-4xl font-bold text-text-primary mb-2 font-heading flex">
                <Counter from={0} to={500} suffix="+" suffixClassName="text-accent" />
              </div>
              <div className="text-[11px] text-text-secondary uppercase tracking-widest leading-relaxed">
                Young<br/>Innovators<br/>(Goal)
              </div>
            </div>
            <div className="w-[1px] bg-accent/30 hidden sm:block mx-4"></div>
            
            <div className="flex-1 min-w-[120px]">
              <div className="text-3xl md:text-4xl font-bold text-text-primary mb-2 font-heading flex">
                <Counter from={0} to={4} suffix="+" suffixClassName="text-accent" />
              </div>
              <div className="text-[11px] text-text-secondary uppercase tracking-widest leading-relaxed">
                Years<br/>Active
              </div>
            </div>
            <div className="w-[1px] bg-accent/30 hidden sm:block mx-4"></div>

            <div className="flex-1 min-w-[120px]">
              <div className="text-3xl md:text-4xl font-bold text-text-primary mb-2 font-heading flex">
                <Counter from={0} to={15} suffix="+" suffixClassName="text-accent" />
              </div>
              <div className="text-[11px] text-text-secondary uppercase tracking-widest leading-relaxed">
                Competition<br/>Wins
              </div>
            </div>
            <div className="w-[1px] bg-accent/30 hidden sm:block mx-4"></div>

            <div className="flex-1 min-w-[120px]">
              <div className="text-3xl md:text-4xl font-bold text-text-primary mb-2 font-heading flex">
                <Counter from={0} to={1} />
              </div>
              <div className="text-[11px] text-text-secondary uppercase tracking-widest leading-relaxed">
                Int'l<br/>Stage<br/>(IIT Roorkee)
              </div>
            </div>
          </motion.div>

          {/* Focus Areas */}
          <motion.div variants={staggerContainer} className="flex flex-wrap gap-3 mb-12">
            {focusAreas.map((area, index) => (
              <motion.div 
                key={index}
                variants={fadeInRight}
                className="bg-bg-secondary border border-text-primary/10 text-text-primary text-[13px] px-5 py-2.5 rounded-full flex items-center gap-2 hover:border-accent hover:scale-105 transition-all duration-300 cursor-default"
              >
                <span className="text-accent">{area.icon}</span> <span>{area.name}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div variants={fadeInUp}>
            <a 
              href="https://www.linkedin.com/company/shashan-robotics" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 border-[1px] border-text-primary/40 text-text-primary px-8 py-4 rounded-full font-semibold text-sm uppercase tracking-widest hover:bg-text-primary hover:text-bg-primary hover:border-text-primary transition-all duration-300"
            >
              Learn More About Shashan <span>→</span>
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: Visual Card */}
        <div className="hidden lg:flex flex-col justify-center items-center flex-1 max-w-sm ml-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="group relative w-full bg-bg-secondary border-l-[4px] border-l-accent p-10 md:p-12 hover:shadow-[0_0_40px_-15px_rgba(255,107,44,0.3)] transition-all duration-500 rounded-r-2xl"
          >
            <div className="text-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Our Mission
            </div>
            <div className="font-heading text-2xl md:text-3xl text-text-primary leading-snug font-medium mb-8">
              "We don't just build robots.<br />
              We build the people<br />
              who build the future."
            </div>
            <div className="text-text-secondary text-sm tracking-widest uppercase">
              — Krish Shrestha<br/>
              <span className="text-[10px] text-text-tertiary mt-1 block">Executive Director</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default ShashanRobotics;
