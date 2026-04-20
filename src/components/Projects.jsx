import { ExternalLink } from 'lucide-react';
import { GithubIcon as Github } from './Icons';

export default function Projects() {
  const projects = [
    {
      title: "Dual-Module Career Guidance & Rank Prediction Platform",
      problem: "A monolithic architecture was causing performance bottlenecks and tight coupling between the rank prediction logic and career counselling engine.",
      solution: "Decoupled the platform into two independent modules. Built a RIASEC-based assessment engine dynamically selecting 50 balanced questions from a 500+ dataset with session-based state management.",
      techStack: ["Python", "Flask", "React.js", "SQLite", "Pandas", "ReportLab"],
      impact: "Improved scalability and maintainability. Automated PDF report generation delivering structured, data-driven career recommendations.",
      engineering: "State management for dynamic assessment engine, PDF generation automation, monolithic-to-micro-module refactoring."
    },
    {
      title: "AI Powered PDF to Audio Converter",
      problem: "Need for an accessible tool to consume long-form documents (PDF/DOCX) on the go with natural-sounding speech.",
      solution: "Developed a full-stack pipeline. Extracted text via backend APIs and integrated GenAI TTS models (Coqui/ElevenLabs) for high-quality audio synthesis.",
      techStack: ["Python", "FastAPI", "React.js", "SQLite", "GenAI (Coqui/ElevenLabs)"],
      impact: "Enabled natural-sounding audio generation for large documents with a clean React interface for playback and history management.",
      engineering: "Asynchronous processing with FastAPI for heavy audio generation tasks, database modeling for user history."
    },
    {
      title: "High-Resolution Text-to-Image Generation",
      problem: "Generating high-resolution images via natural language prompts requires heavy compute and optimized memory handling.",
      solution: "Built a Stable Diffusion system using PyTorch. Created an interactive Gradio web app for real-time inference.",
      techStack: ["PyTorch", "Generative AI", "Gradio", "CUDA", "PIL"],
      impact: "Achieved 35% faster inference and 30% lower memory usage. Improved visual quality by 25% through PIL post-processing pipelines.",
      engineering: "GPU acceleration (CUDA) implementation, FP16 mixed precision optimization, pipeline upscaling."
    },
    {
      title: "Transport Fuel Monitoring and Analytics System",
      problem: "Inefficient manual fuel tracking leading to data loss and inability to monitor driver statistics.",
      solution: "Developed a role-based Flask system with secure authentication, admin dashboard for tracking, and CSV reporting.",
      techStack: ["Python", "Flask", "SQLite", "TailwindCSS"],
      impact: "Streamlined vehicle-based fuel logging and provided actionable insights via a scalable, modular UI.",
      engineering: "Structured relational database workflows, RBAC (Role-Based Access Control) implementation."
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Engineering</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
          <p className="mt-4 text-slate-400 max-w-2xl">
            Real-world systems prioritizing architecture, data integrity, and performance.
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-slate-800/20 rounded-2xl border border-slate-700/50 overflow-hidden card-hover">
              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                  <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                  <div className="flex gap-3">
                    <button className="p-2 bg-slate-800 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 transition-colors" title="Source Code">
                      <Github size={20} />
                    </button>
                    <button className="p-2 bg-slate-800 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 transition-colors" title="Live Demo">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="text-sm font-semibold text-accent uppercase tracking-wider mb-2">The Problem</h4>
                    <p className="text-slate-300 leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-2">The Solution</h4>
                    <p className="text-slate-300 leading-relaxed">{project.solution}</p>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Engineering Highlights & Impact</h4>
                  <ul className="space-y-2 text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">▹</span>
                      <span><strong>Impact:</strong> {project.impact}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">▹</span>
                      <span><strong>Decisions:</strong> {project.engineering}</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-slate-700/50 pt-6">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-800/80 border border-slate-700 text-xs font-medium text-slate-300 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
