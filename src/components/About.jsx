import { Code, Database, Cpu } from 'lucide-react';

export default function About() {
  const focuses = [
    {
      icon: <Database className="text-primary" size={28} />,
      title: "Data Engineering & Analysis",
      description: "Processing, cleaning, and extracting value from large datasets. I build pipelines that handle data efficiently and extract actionable insights through EDA and clustering."
    },
    {
      icon: <Code className="text-accent" size={28} />,
      title: "Backend Systems",
      description: "Architecting scalable APIs and databases using Python, FastAPI, and Flask. I focus on secure authentication, optimized queries, and solid system design."
    },
    {
      icon: <Cpu className="text-emerald-400" size={28} />,
      title: "AI & ML Integrations",
      description: "Deploying Generative AI, PyTorch models, and TTS systems into production environments. I bridge the gap between machine learning models and web applications."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
            <p>
              I am a Software Engineer driven by the challenge of turning complex problems into scalable, efficient systems. While many developers focus solely on the visual layer, my strength lies in the <strong className="text-white">engine room</strong>.
            </p>
            <p>
              From handling 1M+ records for data analysis to building full-stack platforms with dynamic AI integrations, I enjoy managing the entire lifecycle of an application—from database schema design to the final React UI.
            </p>
            <p>
              Currently, I'm focused on projects that combine advanced data analysis with intuitive web interfaces, ensuring that powerful backend logic translates to seamless user experiences.
            </p>
          </div>

          <div className="grid gap-6">
            {focuses.map((focus, index) => (
              <div key={index} className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/50 card-hover flex gap-5">
                <div className="p-3 bg-slate-800 rounded-lg h-fit">
                  {focus.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{focus.title}</h3>
                  <p className="text-slate-400">{focus.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
