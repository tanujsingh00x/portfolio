import React from "react";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      className="mt-10 md:mt-0 text-white flex flex-col md:flex-row items-center justify-between px-8 md:px-16 lg:px-24 py-16 md:py-17"
      id="home"
    >
      <div className="flex-1 space-y-8">
        {/* Social icons */}
        <div className="flex flex-row md:flex-col gap-5 text-2xl w-5">
          <a
            href="https://www.instagram.com/tanuj_singh00x"
            className="hover:text-black"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.linkedin.com/in/tanujsingh00x/"
            className="hover:text-black"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/tanujsingh00x"
            className="hover:text-black"
          >
            <FaGithub />
          </a>
        </div>

        <div>
          <h1 className="text-4xl md:text-6xl font-bold mt-6">Tanuj Singh</h1>
          <h2 className="text-xl md:text-3xl font-semibold border-l-4 border-white pl-3 mt-2">
            Full Stack Developer
          </h2>
        </div>

        <p className="text-xl md:text-2xl text-gray-100 max-w-xl">
          I’m a Full Stack Developer passionate about crafting clean, responsive,
          and user-friendly web interfaces. I specialize in turning ideas into
          interactive experiences using modern technologies like React,
          TypeScript, and Tailwind CSS.
        </p>

        {/* Button */}
        <a
          href="/TANUJCV.pdf"
          download
          className="inline-block bg-black text-white font-semibold px-6 py-3 rounded-full hover:bg-gray-900 transition-colors duration-300"
        >
          Download CV
        </a>
      </div>

      {/* Right image */}
      <div className="mt-10 md:mt-0 flex justify-center relative">
        <img
          src="super.png"
          alt="Developer"
          className="w-72 md:w-auto object-contain"
        />
        {/* Bottom underline */}
        <div className="absolute bottom-0 bg-white h-2 w-60 md:w-95"></div>
      </div>
    </section>
  );
};

export default Hero;
