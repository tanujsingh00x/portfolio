export default function SkillsSection() {
  return (
    <section className="w-full px-6 py-10 text-white" id="skills">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold tracking-wide">Skills</h2>
        <p className="mt-5 text-xl md:text-2xl">
          A collection of my technical skills and expertise honed through
          various projects and experiences
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-15">
          {/* FRONTEND */}
          <SkillCard
            title="Frontend"
            skills={[
              { icon: "/svg/html5-svgrepo-com.svg", label: "HTML" },
              { icon: "/svg/css3-svgrepo-com.svg", label: "CSS" },
              { icon: "/svg/javascript-svgrepo-com.svg", label: "JavaScript" },
              { icon: "/svg/react-svgrepo-com.svg", label: "React JS" },
              { icon: "/svg/bootstrap-svgrepo-com.svg", label: "Bootstrap" },
              { icon: "/svg/redux-svgrepo-com.svg", label: "Redux" },
              { icon: "/svg/nextjs-svgrepo-com.svg", label: "Next JS" },
              { icon: "/svg/tailwind-svgrepo-com.svg", label: "Tailwind" },
            ]}
          />

          {/* BACKEND */}
          <SkillCard
            title="Backend (Basic)"
            skills={[
              { icon: "/svg/node-svgrepo-com.svg", label: "Node JS" },
              { icon: "/svg/express-svgrepo-com.svg", label: "Express JS" },
              { icon: "/svg/mysql-svgrepo-com.svg", label: "MySQL" },
              { icon: "/svg/mongodb-svgrepo-com.svg", label: "MongoDB" },
              { icon: "/svg/firebase-svgrepo-com.svg", label: "Firebase" },
              { icon: "/svg/postgresql-svgrepo-com.svg", label: "PostgreSQL" },
            ]}
          />

          {/* LANGUAGES */}
          <SkillCard
            title="Languages"
            skills={[
              { icon: "/svg/c-svgrepo-com.svg", label: "C Lang." },
              { icon: "/svg/python-svgrepo-com.svg", label: "Python" },
              { icon: "/svg/react-svgrepo-com.svg", label: "React JS" },
              { icon: "/svg/javascript-svgrepo-com.svg", label: "JavaScript" },
              { icon: "/svg/typescript-svgrepo-com.svg", label: "TypeScript" },
            ]}
          />

          {/* TOOLS */}
          <SkillCard
            title="Tools"
            skills={[
              { icon: "/svg/git-svgrepo-com.svg", label: "Git" },
              { icon: "/svg/github-svgrepo-com.svg", label: "GitHub" },
              { icon: "/svg/vscode-svgrepo-com.svg", label: "VS Code" },
              { icon: "/svg/postman-svgrepo-com.svg", label: "Postman" },
              { icon: "/svg/vercel-svgrepo-com.svg", label: "Vercel" },
              { icon: "/svg/netlify-svgrepo-com.svg", label: "Netlify" },
              { icon: "/svg/figma-svgrepo-com.svg", label: "Figma" },
              { icon: "/svg/powerbi-svgrepo-com.svg", label: "PowerBi" },
              { icon: "/svg/wordpress-svgrepo-com.svg", label: "Wordpress" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function SkillCard({ title, skills }) {
  return (
    <div className="p-6 rounded-xl shadow-lg border border-white transform transition-all duration-300 hover:shadow-cyan-400/50 hover:-translate-y-2 hover:scale-105">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
        {skills.map((s, i) => (
          <div
            key={i}
            className="flex items-center justify-center gap-2 p-1 rounded-lg border border-white bg-gray-300 transform transition-all duration-300 hover:-translate-y-2 hover:scale-100"
          >
            <img src={s.icon} alt={s.label} className="w-5 h-5 md:w-8 md:h-8" />
            <span className="text-sm md:text-xl text-black">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
