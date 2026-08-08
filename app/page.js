import React from 'react';
import { Mail, ExternalLink, Cpu, Terminal, Layers, ArrowUpRight } from 'lucide-react';

// Custom inline SVG icons for GitHub and LinkedIn
const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.7a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z" />
  </svg>
);

export default function Portfolio() {
  const projects = [
    {
      title: "AgroShield AI — Smart Crop Protection",
      category: "Edge AI & Swarm IoT",
      description: "An AI-driven swarm IoT bird and pest deterrent system utilizing custom YOLOv8 edge vision models, real-time audio-visual response triggers, and a unified cloud dashboard.",
      tags: ["YOLOv8", "ESP32", "Python", "MQTT", "React"],
      github: "https://github.com/bhosalepranali2005-web/AI-Driven-Swarm-IoT-Bird-Deterrent-System-with-Predictive-Adaptive-Crop-Protection",
      demo: "https://demo.com"
    },
    {
      title: "BrainLogic Lab Platform",
      category: "Full-Stack Web App",
      description: "Interactive educational logic-testing platform designed for structured cognitive evaluation, featuring real-time telemetry, user routing, and stateful game engines.",
      tags: ["Next.js", "React", "Tailwind CSS", "Node.js"],
      github: "https://github.com/bhosalepranali2005-web/BrainLogic-Lab-Platform",
      demo: "https://demo.com"
    },
    {
      title: "Real-Time Embedded Health Analytics",
      category: "Embedded & Machine Learning",
      description: "Predictive lifestyle and health risk evaluation pipeline leveraging Random Forest classification on sensor telemetry for percentile ranking and predictive health insights.",
      tags: ["Python", "Scikit-Learn", "Embedded C", "Flask"],
      github: "https://github.com/bhosalepranali2005-web/Real-Time-Embedded-Health-Analytics",
      demo: "https://demo.com"
    }
  ];

  const skills = [
    { title: "Hardware & Microcontrollers", items: ["ARM Cortex-M4", "STM32", "ESP32", "LPC2148", "Raspberry Pi"] },
    { title: "Embedded & Languages", items: ["Embedded C/C++", "Python", "FreeRTOS", "UART / SPI / I2C", "CAN"] },
    { title: "AI & Computer Vision", items: ["YOLOv8", "OpenCV", "PyTorch", "Edge Impulse", "TensorFlow Lite"] },
    { title: "Web & IoT Infrastructure", items: ["React", "Next.js", "Tailwind CSS", "MQTT", "Flask / Node.js"] }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-slate-950">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <span className="text-lg font-bold tracking-wider text-teal-400 font-mono">
            Pranali Bhosale <span className="text-slate-500 text-sm font-normal">/ ENTC</span>
          </span>
          <div className="flex space-x-6 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-teal-400 transition">About</a>
            <a href="#projects" className="hover:text-teal-400 transition">Projects</a>
            <a href="#skills" className="hover:text-teal-400 transition">Skills</a>
            <a href="#contact" className="hover:text-teal-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-36 pb-20 px-6 max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 text-xs font-mono mb-6">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
          Electronics & Telecommunication Engineer
        </div>

        <p className="text-teal-400 font-mono text-sm mb-2 tracking-wide">Hi, I'm</p>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
          PRANALI PRAVIN BHOSALE
        </h1>
        
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-6 text-slate-400">
          Designing <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">Intelligent Hardware</span> & Edge AI Systems.
        </h2>
        
        <p className="text-slate-400 text-lg md:text-xl max-w-3xl mb-8 leading-relaxed">
          I build embedded architectures, IoT networks, and computer vision pipelines that bridge physical hardware with real-time intelligent software solutions.
        </p>

        <div className="flex flex-wrap gap-4">
          <a href="#projects" className="px-6 py-3 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold transition flex items-center gap-2">
            View Projects <ArrowUpRight className="w-4 h-4" />
          </a>
          <a href="#contact" className="px-6 py-3 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-300 font-medium transition">
            Get In Touch
          </a>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-800/60">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Featured Engineering Projects</h2>
            <p className="text-slate-400 text-sm mt-1">Key systems built across embedded hardware, Edge AI, and web platforms.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, index) => (
            <div key={index} className="p-6 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-teal-500/40 transition flex flex-col justify-between group">
              <div>
                <span className="text-xs font-mono text-teal-400 mb-2 block">{p.category}</span>
                <h3 className="text-xl font-bold mb-3 group-hover:text-teal-300 transition">{p.title}</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">{p.description}</p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-2.5 py-1 text-xs rounded bg-slate-800 text-slate-300 font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-slate-400 pt-4 border-t border-slate-800/60">
                  <a href={p.github} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition flex items-center gap-1.5 text-xs">
                    <GithubIcon className="w-4 h-4" /> Code
                  </a>
                  <a href={p.demo} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition flex items-center gap-1 text-xs">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section id="skills" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-800/60">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-12">Technical Expertise</h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group, idx) => (
            <div key={idx} className="p-6 rounded-xl bg-slate-900/30 border border-slate-800/60">
              <h3 className="text-base font-semibold mb-4 text-teal-400 font-mono">{group.title}</h3>
              <ul className="space-y-2">
                {group.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="text-sm text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-800/60 text-center">
        <h2 className="text-3xl font-bold mb-4">Let's Connect & Build</h2>
        <p className="text-slate-400 max-w-xl mx-auto mb-8">
          Interested in discussing embedded systems development, Edge AI integrations, or technical collaborations? Feel free to reach out.
        </p>

        <div className="flex justify-center items-center gap-6">
          <a href="https://github.com/bhosalepranali2005-web" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-slate-900 border border-slate-800 hover:border-teal-500 hover:text-teal-400 transition">
            <GithubIcon className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/pranali-bhosale/" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-slate-900 border border-slate-800 hover:border-teal-500 hover:text-teal-400 transition">
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a href="https://bhosalepranali2005@gmail.com" className="p-3 rounded-full bg-slate-900 border border-slate-800 hover:border-teal-500 hover:text-teal-400 transition">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-800/60 text-center text-slate-500 text-xs font-mono">
        © {new Date().getFullYear()} Pranali Pravin Bhosale. Designed & Built with Next.js & Tailwind CSS.
      </footer>
    </div>
  );
}