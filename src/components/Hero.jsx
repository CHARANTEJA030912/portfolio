import { ArrowRight, Terminal, Database, Server } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background glowing elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-sm font-medium text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Available for new opportunities
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
            Data-Driven <br />
            <span className="text-gradient">Full-Stack Engineer</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed">
            I engineer robust backend systems and intelligent AI integrations, turning raw data into highly functional, scalable web applications.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="#projects" 
              className="px-8 py-3.5 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] flex items-center gap-2"
            >
              View Work <ArrowRight size={20} />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-all border border-slate-700"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Abstract Tech Graphic */}
        <div className="relative hidden lg:block h-[500px]">
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-800/40 to-slate-800/10 rounded-2xl border border-slate-700/50 backdrop-blur-sm p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500 flex flex-col justify-between shadow-2xl">
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-rose-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
            
            <div className="space-y-4 flex-1 font-mono text-sm">
              <div className="flex items-start gap-3 text-primary">
                <Terminal size={18} className="mt-1 flex-shrink-0" />
                <span>Initializing system structure...</span>
              </div>
              <div className="flex items-start gap-3 text-slate-300">
                <Database size={18} className="mt-1 text-accent flex-shrink-0" />
                <span>Loading PostgreSQL data streams... [OK]</span>
              </div>
              <div className="flex items-start gap-3 text-slate-300">
                <Server size={18} className="mt-1 text-emerald-400 flex-shrink-0" />
                <span>FastAPI backend operational. Port 8000.</span>
              </div>
              <div className="pl-8 text-slate-500">
                def process_data(payload):<br/>
                &nbsp;&nbsp;model = load_ai_model()<br/>
                &nbsp;&nbsp;return model.predict(payload)
              </div>
              <div className="flex items-start gap-3 text-primary animate-pulse">
                <span>&gt; Ready for input_</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
