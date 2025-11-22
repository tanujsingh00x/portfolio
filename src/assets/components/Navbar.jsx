const Navbar = () => {
  return (
    <div className="flex justify-center items-center">
      <nav className="fixed top-8 flex space-x-5 md:space-x-10 text-sm md:text-xl px-5 md:px-10 py-3 rounded-full border border-white/40 bg-white/10 backdrop-blur-lg shadow-[0_0_20px_rgba(255,255,255,0.1)]">
        <a
          href="#home"
          className="text-white font-semibold hover:underline underline-offset-3 transition-transform duration-300 hover:scale-110"
        >
          Home
        </a>
        <a
          href="#skills"
          className="text-white font-semibold hover:underline underline-offset-3 transition-transform duration-300 hover:scale-110"
        >
          Skills
        </a>
        <a
          href="#projects"
          className="text-white font-semibold hover:underline underline-offset-3 transition-transform duration-300 hover:scale-110"
        >
          Projects
        </a>
        <a
          href="#contact"
          className="text-white font-semibold hover:underline underline-offset-3 transition-transform duration-300 hover:scale-110"
        >
          Contact
        </a>
      </nav>
    </div>
  );
};

export default Navbar;
