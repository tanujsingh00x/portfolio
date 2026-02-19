import React from "react";

const About = () => {
  return (
    <section className="py-5 flex flex-col md:flex-row items-center justify-center gap-12 px-6 md:px-20">
      {/* Image Section */}
      <div className="flex justify-center">
        <svg
          viewBox="0 0 200 200"
          className="w-80 md:w-130"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <clipPath id="blobClip">
              <path
                d="M50.1,-16.5C58.6,9.8,54.8,40,36,54.9C17.3,69.8,-16.4,69.4,-38.3,53.3C-60.2,37.3,-70.3,5.6,-61.9,-20.6C-53.6,-46.8,-26.8,-67.5,-3,-66.5C20.8,-65.5,41.7,-42.9,50.1,-16.5Z"
                transform="translate(100 100)"
              />
            </clipPath>
          </defs>

          <image
            href="/dp.png"
            width="120"
            height="140"
            clipPath="url(#blobClip)"
            x="35"
            y="28"
            preserveAspectRatio="xMidYMid slice"
          />
        </svg>
      </div>

      {/* Text Section */}
      <div className="text-white max-w-xl text-center md:text-left">
        <h2 className="text-3xl md:text-5xl font-bold mb-2 text-white">
          About Me
        </h2>
        <h3 className="text-2xl md:text-4xl font-semibold text-black mb-4">
          Full Stack Developer !
        </h3>
        <p className="text-xl md:text-2xl mb-6 text-gray-100">
          Hi, I’m a Full Stack Developer passionate about blending design and
          technology to build beautiful, responsive web applications. I bring
          ideas to life using HTML, CSS, JavaScript, modern frameworks like
          React and Next.js, modern CSS frameworks like Tailwind CSS, and
          Bootstrap. My focus is on crafting sleek UI/UX designs that deliver
          both style and performance. I love experimenting with new tools and
          trends to keep my work fresh, modern.
        </p>
        <button className="cursor-pointer bg-black text-white px-6 py-2 rounded-full hover:bg-gray-900 transition">
          Read More
        </button>
      </div>
    </section>
  );
};

export default About;
