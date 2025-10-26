export default function About() {
  return (
    <section className="p-6 md:p-10 bg-gray-50 text-center min-h-[80vh] flex flex-col items-center justify-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">👨‍💻 About Me</h2>

      <p className="max-w-2xl text-gray-600 mb-6 leading-relaxed">
        Hi, I’m <span className="font-semibold">Taimoor Ali</span> — a passionate
        web developer currently training under the NAVTTC MERN Stack Program.
        I love building modern, interactive web applications using
        React, Node.js, Express, and MongoDB.  
        <br />
        This app showcases all my hosted assignments, projects, and
        presentations in one place.
      </p>

      <div className="flex space-x-6 mt-4">
        <a
          href="https://github.com/TaimoorAli25jsf2002"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-800 hover:text-black border border-gray-300 px-4 py-2 rounded-full transition hover:bg-gray-100"
        >
          💻 GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/taimoor-ali-abdul-shakoor-948621387/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:text-blue-900 border border-blue-300 px-4 py-2 rounded-full transition hover:bg-blue-100"
        >
          🔗 LinkedIn
        </a>
      </div>
    </section>
  );
}
