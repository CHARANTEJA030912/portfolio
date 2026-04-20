export default function Skills() {
  const skillCategories = [
    {
      title: "Core Strengths",
      skills: ["Python", "SQL", "React.js", "REST APIs", "Data Analysis", "Feature Engineering"]
    },
    {
      title: "Data & AI",
      skills: ["Pandas", "NumPy", "Matplotlib", "PyTorch", "K-Means / PCA", "Generative AI", "Gradio"]
    },
    {
      title: "Backend & Web",
      skills: ["FastAPI", "Flask", "JavaScript", "SQLite", "TailwindCSS"]
    },
    {
      title: "Familiar Tools",
      skills: ["Git", "Postman", "Tableau", "Excel", "Jupyter", "Azure"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-900/50 relative border-y border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Arsenal</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
          <p className="mt-4 text-slate-400 max-w-2xl">
            A refined stack focused on robust backend architecture, advanced data processing, and clean frontend implementation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/50 card-hover">
              <h3 className="text-xl font-semibold text-white mb-6 border-b border-slate-700 pb-3">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
