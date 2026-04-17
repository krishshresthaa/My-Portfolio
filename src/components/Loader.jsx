import { motion } from "framer-motion";

const Loader = ({ setLoading }) => {
  return (
    <motion.div
      className="fixed inset-0 z-[10000] bg-black flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, display: "none" }}
      transition={{ duration: 1, delay: 2, ease: "easeInOut" }}
      onAnimationComplete={() => setLoading(false)}
    >
      <div className="relative flex items-center justify-center font-heading text-6xl text-white tracking-widest lowercase">
        <motion.span
          className="absolute -z-10 text-[15rem] text-outline font-bold opacity-30 select-none"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          K
        </motion.span>
        <span>kr</span>
        <span className="relative">
          i
          <motion.span 
            className="absolute top-[2px] left-[6px] w-[6px] h-[6px] bg-accent rounded-full"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
          ></motion.span>
        </span>
        <span>sh</span>
      </div>
    </motion.div>
  );
};

export default Loader;
