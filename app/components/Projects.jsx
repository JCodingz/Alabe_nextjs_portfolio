export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A sleek portfolio built with Next.js and Tailwind CSS.",
      link: "#",
    },
    {
      title: "Task Manager",
      description: "A productivity app using Next.js and Node.js backend.",
      link: "#",
    },
    {
      title: "Blog Platform",
      description: "A blog built with Next.js and MDX for content.",
      link: "#",
    },
  ];

  return (
    <section id="projects" className="px-8 py-20 bg-slate-700 max-w-6xl mx-auto">
      <h2 className="text-3xl font-semibold text-shadow-white mb-8">Projects</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="p-6 rounded-lg shadow hover:shadow-lg transition bg-gray-50"
          >
            <h3 className="text-xl font-semibold mb-2 text-gray-900">
              {project.title}
            </h3>
            <p className="text-gray-700 mb-4">{project.description}</p>
            <a
              href={project.link}
              className="text-blue-600 font-medium hover:underline"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
