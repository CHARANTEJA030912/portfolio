import { Briefcase } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: "Freelance Web Developer",
      company: "Gajulapalli Infra",
      date: "May 2025 – Sept 2025",
      points: [
        "Converted business requirements into technical tasks, driving the development of internal web applications.",
        "Built and tested robust UI components, ensuring functional accuracy and cross-browser compatibility.",
        "Assisted in debugging system issues and maintained critical technical documentation and update logs."
      ]
    },
    {
      role: "Data Analytics Virtual Experience",
      company: "Deloitte (via Forage)",
      date: "Jan 2025",
      points: [
        "Conducted exploratory data analysis (EDA) on large, business-driven datasets using SQL and Excel.",
        "Designed interactive dashboards to visualize key business metrics, identifying trends and correlations.",
        "Applied data validation and accuracy checks to ensure high reliability in reporting."
      ]
    },
    {
      role: "AI & Software Intern",
      company: "Beetlelabs",
      date: "Nov 2024 – Dec 2024",
      points: [
        "Improved dataset quality through custom preprocessing and validation pipelines.",
        "Debugged backend logic and verified fixes to enhance system reliability.",
        "Collaborated with engineering teams to optimize internal tools and user workflows."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-900/50 relative border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
        </div>

        <div className="relative border-l-2 border-slate-800 ml-3 md:ml-0">
          {experiences.map((exp, idx) => (
            <div key={idx} className="mb-12 relative pl-8 md:pl-10">
              <div className="absolute -left-[17px] top-1 bg-slate-900 border-2 border-primary rounded-full p-1.5">
                <Briefcase size={16} className="text-primary" />
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <div className="text-accent font-medium mt-1">{exp.company}</div>
                </div>
                <div className="text-slate-400 text-sm font-medium mt-2 md:mt-0 bg-slate-800/50 px-3 py-1 rounded-full w-fit">
                  {exp.date}
                </div>
              </div>
              
              <ul className="space-y-3 mt-4 text-slate-300">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-slate-500 mt-1">▹</span>
                    <span>{point}</span>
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
