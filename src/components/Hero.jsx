import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background massive 'K' */}
      <motion.div
        className="absolute left-20 top-1/2 -translate-y-1/2 text-[45vw] font-heading font-medium leading-none text-outline select-none pointer-events-none opacity-20 z-0"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 0.2 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
      >
        K
      </motion.div>

      {/* Diagonal Ticker Band 1 (White, Top to Bottom Right) */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-[300%] md:w-[150%] h-14 md:h-[4.5rem] bg-text-primary transition-colors flex items-center overflow-hidden z-10"
        style={{ transform: "translate(-50%, -50%) rotate(30deg) translate(15vw, -30vh)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <motion.div
          className="flex whitespace-nowrap min-w-full"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 12, repeat: Infinity }}
        >
          {/* Create two sets of identical items for seamless looping */}
          {[1, 2].map((set) => (
            <div key={set} className="flex items-center text-bg-primary transition-colors text-xl md:text-2xl font-bold tracking-[0.2em] px-4 font-heading uppercase">
              <span className="text-bg-primary transition-colors">MARKETING</span>
              <span className="mx-8 text-accent text-3xl">•</span>
              <span className="text-bg-primary transition-colors">MOTION</span>
              <span className="mx-8 text-accent text-3xl">•</span>
              <span className="text-bg-primary transition-colors">ANIMATION</span>
              <span className="mx-8 text-accent text-3xl">•</span>
              <span className="text-bg-primary transition-colors">BRNDING</span>
              <span className="mx-8 text-accent text-3xl">•</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Main Text Container */}
      <div className="relative z-30 max-w-5xl md:pl-0 w-full px-6 md:px-10 pt-16 pointer-events-none">
        <motion.div
          className="text-text-primary transition-colors text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.2] font-heading font-medium tracking-tight"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Brand.<span className="text-text-secondary transition-colors">Design.</span><span className="text-text-secondary transition-colors">Product.</span><br />
          In-Hous Development.<br />
          &More
        </motion.div>
      </div>

      {/* Diagonal Ticker Band 2 (Dark, Bottom Left to Right) */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-[300%] md:w-[150%] h-14 md:h-[4rem] bg-bg-secondary border-y border-border-secondary transition-colors flex items-center overflow-hidden z-40"
        style={{ transform: "translate(-50%, -50%) rotate(-8deg) translate(0, 30vh)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <motion.div
          className="flex whitespace-nowrap min-w-full"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 18, repeat: Infinity }}
        >
          {[1, 2].map((set) => (
            <div key={set} className="flex items-center text-text-primary transition-colors text-[0.9rem] md:text-lg font-semibold tracking-[0.2em] px-4 font-sans uppercase">
              <span className="text-text-secondary transition-colors">CREATIVE DESIGN</span>
              <span className="mx-12 text-accent text-2xl">•</span>
              <span className="text-text-primary transition-colors">UI/UX</span>
              <span className="mx-12 text-accent text-2xl">•</span>
              <span className="text-text-primary transition-colors">MARKETING</span>
              <span className="mx-12 text-accent text-2xl">•</span>
              <span className="text-text-primary transition-colors">MOTION</span>
              <span className="mx-12 text-accent text-2xl">•</span>
              <span className="text-text-secondary transition-colors">ANIMATION</span>
              <span className="mx-12 text-accent text-2xl">•</span>
              <span className="text-text-primary transition-colors">BRNDING</span>
              <span className="mx-12 text-accent text-2xl">•</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
