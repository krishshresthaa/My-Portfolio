import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

const About = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <section 
      className="relative min-h-screen flex items-center overflow-hidden py-24 md:py-32 px-6 md:px-32 group"
      onMouseMove={handleMouseMove}
    >
      {/* Dynamic Cursor Spotlight that follows the mouse within the section */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100 mix-blend-screen"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 255, 255, 0.05),
              transparent 80%
            )
          `,
        }}
      />

      {/* Background massive 'A' parallax */}
      <motion.div
        className="absolute left-10 md:left-20 top-1/2 -translate-y-1/2 text-[45vw] font-heading font-bold leading-none text-outline select-none pointer-events-none opacity-10"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "circOut" }}
      >
        A
      </motion.div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-16 md:pl-20">

        {/* Section Heading */}
        <div className="lg:w-1/3">
          <motion.h2
            className="text-text-primary transition-colors text-4xl md:text-5xl font-heading uppercase tracking-widest relative inline-block py-2"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring", stiffness: 50 }}
          >
            ABOUT ME
            <motion.span 
              className="absolute bottom-0 left-0 h-[2px] bg-accent transition-colors"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
            ></motion.span>
          </motion.h2>
        </div>

        {/* Content */}
        <div className="lg:w-2/3 flex flex-col items-start gap-12 border-l border-white/10 pl-8 md:pl-16 relative">
          
          <motion.div
            className="text-text-primary transition-colors text-3xl md:text-4xl lg:text-[3rem] leading-[1.2] font-semibold tracking-tight uppercase"
            initial={{ y: 30, opacity: 0, filter: "blur(10px)" }}
            whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Design. Build.<br/><span className="text-accent italic font-light">Make It Work.</span>
          </motion.div>

          <motion.div
            className="text-text-secondary transition-colors text-lg md:text-xl lg:text-2xl leading-relaxed uppercase relative max-w-3xl tracking-wide font-light"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            I’m <span className="text-text-primary font-medium">Krish Shrestha</span>, a Kathmandu-based digital creator specializing in design, development, and visuals.
            <br/><br/>
            I create clean, functional digital experiences that don’t just look good—they <span className="underline decoration-accent underline-offset-4 decoration-2">work flawlessly</span>.
          </motion.div>

          {/* Magnetic-style Button */}
          <motion.a
            href="#contact"
            className="mt-6 flex items-center gap-4 text-text-primary uppercase tracking-widest font-heading font-bold text-lg group cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.9 }}
            whileHover={{ x: 10 }}
          >
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300">
              <div className="w-2 h-2 rounded-full bg-accent group-hover:scale-150 transition-transform"></div>
            </div>
            Talk to me
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default About;
