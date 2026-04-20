import { Mail } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './Icons';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Let's Build Something.</h2>
        <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
          I'm currently looking for new opportunities. Whether you have a question, a project idea, or just want to connect, my inbox is always open.
        </p>

        <a 
          href="mailto:charantejamadhamsetti6148@gmail.com"
          className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] mb-16"
        >
          <Mail size={20} /> Say Hello
        </a>

        <div className="flex justify-center gap-8 border-t border-slate-800/50 pt-12">
          <a href="https://github.com/CHARANTEJA030912" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors flex flex-col items-center gap-2 group">
            <div className="p-4 bg-slate-800 rounded-full group-hover:bg-primary/20 group-hover:text-primary transition-all">
              <Github size={24} />
            </div>
            <span className="text-sm font-medium">GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/charan-teja-madhamsetti-99123b288/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors flex flex-col items-center gap-2 group">
            <div className="p-4 bg-slate-800 rounded-full group-hover:bg-primary/20 group-hover:text-primary transition-all">
              <Linkedin size={24} />
            </div>
            <span className="text-sm font-medium">LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
