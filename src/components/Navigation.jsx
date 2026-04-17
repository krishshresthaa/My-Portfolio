import { motion } from "framer-motion";
import { Search, Menu, Play, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";

const Navigation = () => {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-10 py-6 md:py-8 text-xs font-semibold tracking-widest text-text-secondary transition-colors duration-500">
        {/* Left Links */}
        <div className="hidden md:flex gap-4 items-center">
          <a href="#" className="hover:text-text-primary transition-colors">FB</a>
          <span className="text-accent">•</span>
          <a href="#" className="hover:text-text-primary transition-colors">IN</a>
          <span className="text-accent">•</span>
          <a href="#" className="hover:text-text-primary transition-colors">LN</a>
          <span className="text-accent">•</span>
          <a href="#" className="hover:text-text-primary transition-colors">WH</a>
        </div>

        {/* Center Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 text-text-primary font-heading text-4xl tracking-wider lowercase transition-colors duration-500">
          kr<span className="relative">i<span className="absolute top-[2px] left-[5px] w-2 h-2 bg-accent rounded-full"></span></span>sh
        </div>

        {/* Right Nav */}
        <div className="flex items-center gap-6 md:gap-8 ml-auto md:ml-0">
        </div>
      </nav>

      {/* Vertical text left */}
      <div className="hidden md:flex fixed left-10 top-1/2 -translate-y-1/2 z-40 flex-col gap-12 text-[#888] text-[0.65rem] tracking-[0.3em] font-semibold mix-blend-difference rotate-180 transition-colors duration-500" style={{ writingMode: 'vertical-rl' }}>
        <span className="hover:text-white transition-colors cursor-pointer">DEVELOPMENT</span>
        <span className="hover:text-white transition-colors cursor-pointer">DESIGNING</span>
        <span className="hover:text-white transition-colors cursor-pointer">DIGITAL MARKETING</span>
      </div>

      {/* Rotating Badge Top Left */}
      <div className="fixed top-24 left-4 md:left-8 z-40 w-16 h-16 md:w-24 md:h-24 select-none">
        <motion.div
          className="relative w-full h-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full fill-text-primary absolute inset-0 transition-colors duration-500">
            <path id="curve" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
            <text className="text-[10px] uppercase font-bold tracking-[0.2em]">
              <textPath href="#curve">Gleamy Creation • Gleamy Creation • </textPath>
            </text>
          </svg>
        </motion.div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 md:w-10 md:h-10 bg-text-primary rounded-full flex items-center justify-center text-bg-primary font-heading text-lg md:text-xl font-bold italic transition-colors duration-500">
          K
        </div>
      </div>

      {/* Theme Toggle Bottom Right */}
      <div 
        onClick={toggleTheme}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-40 w-16 h-16 md:w-24 md:h-24 select-none cursor-pointer group"
      >
        <motion.div
          className="relative w-full h-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full fill-text-primary absolute inset-0 transition-colors duration-500">
            <path id="curve2" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
            <text className="text-[11px] uppercase font-bold tracking-[0.25em]">
              <textPath href="#curve2">
                {theme === "dark" ? "Switch To Light • Switch To Light • " : "Switch To Dark • Switch To Dark • "}
              </textPath>
            </text>
          </svg>
        </motion.div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 md:w-10 md:h-10 bg-text-primary group-hover:scale-110 transition-transform rounded-full flex items-center justify-center text-bg-primary duration-500">
          {theme === "dark" ? <Sun size={14} className="md:w-[18px] md:h-[18px]" /> : <Moon size={14} className="md:w-[18px] md:h-[18px]" />}
        </div>
      </div>
    </>
  );
};

export default Navigation;
