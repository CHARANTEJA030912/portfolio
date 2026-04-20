import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-dark min-h-screen text-slate-300 font-sans selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-800">
        <p>© {new Date().getFullYear()} Charan Teja Madhamsetti. Engineered with React & TailwindCSS.</p>
      </footer>
    </div>
  );
}

export default App;
