import project1 from "/zcart.png";
import project2 from "/grocy.png";
import project3 from "/rest.png";
import project4 from "/portfolio.png";
import project5 from "/weathernow.png";
import project6 from "/petprime.png";
import { useState } from "react";

const projects = [
  {
    image: project1,
    title: "Genc@art",
    description:
      "A modern electronics e-commerce website built with React and styled using Tailwind CSS, featuring “Shop by Category”, product search, filtering, and sorting for responsive shopping experience.",
    demoLink: "https://zcart00x.netlify.app/",
    codeLink: "https://github.com/tanujsingh00x/zcart",
  },
  {
    image: project2,
    title: "Grocery",
    description:
      "A modern grocery website built with React and styled using Tailwind CSS, enabling users to shop by category through a clean, responsive, and user-friendly interface.",
    demoLink: "https://grocery00x.netlify.app/",
    codeLink: "https://github.com/tanujsingh00x/grocy",
  },
  {
    image: project3,
    title: "SitaRam",
    description:
      "A modern restaurant website built with React and styled with Tailwind CSS, featuring a responsive design and dark mode toggle for an enhanced user experience.",
    demoLink: "https://sitaram00x.netlify.app/",
    codeLink: "https://github.com/tanujsingh00x/restaurant",
  },
  {
    image: project4,
    title: "Portfolio",
    description:
      "A personal portfolio website built with React and styled with Tailwind CSS, designed to showcase projects, skills with a sleek, responsive and user-friendly design.",
    demoLink: "https://portfolio00x.netlify.app/",
    codeLink: "https://github.com/tanujsingh00x/portfolio",
  },
  {
    image: project5,
    title: "WeatherNow",
    description:
      "A responsive weather application built with React and styled using Tailwind CSS, integrating the OpenWeather API to deliver accurate, real-time weather data through a clean and intuitive interface.",
    demoLink: "https://weathernow00x.netlify.app/",
    codeLink: "https://github.com/tanujsingh00x/weather",
  },
  {
    image: project6,
    title: "Pet Prime",
    description:
      "A modern pet-care website developed using React and styled using Tailwind CSS, offering an engaging and user-friendly experience for pet owners.",
    demoLink: "https://petprime.netlify.app/",
    codeLink: "https://github.com/tanujsingh00x/petprime",
  },
];

const ProjectSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleOpen = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="text-white py-5 px-4 mt-10" id="projects">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-15">
          Latest Projects
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="relative group overflow-hidden rounded-2xl shadow-md h-48 sm:h-56 cursor-pointer"
              onClick={() => toggleOpen(idx)}
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full transition-transform duration-300 group-hover:scale-105"
              />

              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-black bg-opacity-70 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-2
                ${
                  openIndex === idx
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-sm text-gray-300 mb-2 px-3">
                  {project.description}
                </p>

                <div className="flex gap-2 mt-3">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cyan-500 text-white text-sm px-2 py-1 rounded hover:bg-cyan-600 transition"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 text-white text-sm px-2 py-1 rounded hover:bg-gray-700 transition"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
