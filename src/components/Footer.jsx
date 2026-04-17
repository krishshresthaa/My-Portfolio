const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-[#050505] py-8 px-6 md:px-32 flex flex-col md:flex-row justify-between items-center text-[#888] text-xs md:text-sm tracking-widest uppercase mt-auto relative z-10">
      <div className="mb-4 md:mb-0">
        © 2026 Krish Shrestha. All Rights Reserved.
      </div>
      <div className="flex gap-6 md:gap-8 flex-wrap">
        <a href="https://www.linkedin.com/in/krish-shrestha-312568286" target="_blank" rel="noreferrer" className="hover:text-[#FF6B2C] transition-colors">
          LinkedIn
        </a>
        <a href="https://www.instagram.com/_krish_shrestha10?igsh=MWt6c29rZXUxbmg0MA==" target="_blank" rel="noreferrer" className="hover:text-[#FF6B2C] transition-colors">
          Instagram
        </a>
        <a href="https://www.facebook.com/share/1CeUvEMvzt/" target="_blank" rel="noreferrer" className="hover:text-[#FF6B2C] transition-colors">
          Facebook
        </a>
        <a href="mailto:krishshrestha068@gmail.com" className="hover:text-[#FF6B2C] transition-colors">
          Email
        </a>
      </div>
    </footer>
  );
};

export default Footer;
