// app/components/Skills.jsx
export default function Skills() {
  const skills = [
    { name: "Next.js", level: 90 },
    { name: "React", level: 85 },
    { name: "Tailwind CSS", level: 80 },
    { name: "Node.js", level: 75 },
    { name: "JavaScript", level: 95 },
  ];

  return (
    <section id="skills" className="px-8 py-20 max-w-4xl mx-auto">
      <h2 className="text-3xl font-semibold text-shadow-white mb-8">Skills</h2>
      <div className="space-y-6">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between mb-1">
              <span className="text-shadow-white">{skill.name}</span>
              <span className="text-shadow-white">{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="h-2 bg-blue-600 rounded-full"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
