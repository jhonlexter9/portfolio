export default function Skills() {
  // Add proficiency levels (0–100)
  const skills = [
    { name: "React", level: 85 },
    { name: "Tailwind CSS", level: 80 },
    { name: "JavaScript", level: 90 },
    { name: "HTML", level: 75 },
  ];

  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-3xl">
        <h2 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-sky-400 to-white bg-clip-text text-transparent">
          Skills 
        </h2>

        <div className="space-y-6">
          {skills.map((skill, i) => (
            <div key={i}>
              {/* Skill name + percentage */}
              <div className="flex justify-between mb-2">
                <span className="font-medium">{skill.name}</span>
                <span className="text-sky-400">{skill.level}%</span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-gray-800 rounded-full h-4">
                <div
                  className="bg-sky-400 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}