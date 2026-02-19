const Services = () => {
  return (
    <section className="py-5 text-white px-4 sm:px-6" id="services">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 sm:mb-8">
          My Services
        </h2>
        <p className="text-base sm:text-2xl text-white max-w-2xl mx-auto mb-8 sm:mb-12">
          As a Full Stack Developer, I focus on crafting beautiful, optimizing and
          responsive web experiences.
        </p>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-10">
          {/* Service 1 */}
          <div className="border-2 p-5 sm:p-8 rounded-lg shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 hover:-translate-y-2 hover:scale-105">
            <div className="text-cyan-400 text-3xl sm:text-4xl mb-3 sm:mb-4">
              🎨
            </div>
            <h3 className="text-3xl font-semibold mb-3 text-amber-300">
              UI/UX Design Implementation
            </h3>
            <p className="text-xl text-white">
              Transforming design prototypes into interactive and pixel-perfect
              web pages using HTML, CSS, and JS frameworks.
            </p>
          </div>

          {/* Service 2 */}
          <div className="border-2 p-5 sm:p-8 rounded-lg shadow-lg transform transition-all duration-300 hover:shadow-cyan-400/50 hover:-translate-y-2 hover:scale-105">
            <div className="text-cyan-400 text-3xl sm:text-4xl mb-3 sm:mb-4">
              📱
            </div>
            <h3 className="text-3xl font-semibold mb-3 text-emerald-300">
              Responsive Web Development
            </h3>
            <p className="text-xl text-white">
              Ensuring seamless experiences across all screen sizes — from
              mobile phones to desktops — using modern CSS and Tailwind.
            </p>
          </div>

          {/* Service 3 */}
          <div className="border-2 p-5 sm:p-8 rounded-lg shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 hover:-translate-y-2 hover:scale-105">
            <div className="text-cyan-400 text-3xl sm:text-4xl mb-3 sm:mb-4">
              ⚡
            </div>
            <h3 className="text-3xl font-semibold mb-3 text-black">
              Performance Optimization
            </h3>
            <p className="text-xl text-white">
              Enhancing load times and user interaction by optimizing assets,
              lazy loading, and using efficient coding practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
