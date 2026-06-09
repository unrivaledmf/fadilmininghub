import { ArrowRight, BookOpen, Database, ExternalLink, Hexagon } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-x-hidden border-8 border-slate-900 relative">
      {/* Background Decor */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Header */}
      <header className="w-full py-8 px-8 md:px-16 mx-auto flex items-center justify-between z-10 relative">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Hexagon className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">fadilmining<span className="text-indigo-400">.cloud</span></span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
           <div className="flex items-center gap-2 px-3 py-1 bg-slate-900/80 border border-slate-800 rounded-full mr-2">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            <span className="text-xs font-medium text-emerald-400 uppercase tracking-widest hidden lg:inline-block">System Online</span>
          </div>
          <a href="#apps" className="hover:text-indigo-400 transition-colors">Applications</a>
          <a href="https://lattice.fadilmining.cloud" className="hover:text-indigo-400 transition-colors">Lattice</a>
          <a href="https://journals.fadilmining.cloud" className="hover:text-indigo-400 transition-colors">Journals</a>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col justify-center px-8 md:px-16 py-12 z-10 relative max-w-6xl mx-auto w-full">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            All systems operational
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4 text-balance">
            Welcome to the <br className="hidden md:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">Fadil Mining</span> Cloud Platform
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl text-balance leading-relaxed">
            Access your unified ecosystem of powerful applications and tools. Choose an application below to get started.
          </p>
        </div>

        {/* Applications Grid */}
        <div id="apps" className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-4">
          
          {/* Card 1: Lattice */}
          <a 
            href="https://lattice.fadilmining.cloud"
            className="group relative overflow-hidden bg-slate-900/40 border border-slate-800 rounded-3xl p-8 transition-all hover:bg-slate-900/60 hover:border-indigo-500/50 flex flex-col justify-between min-h-[280px]"
          >
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity pointer-events-none">
              <Database className="w-24 h-24 text-indigo-500 stroke-[1.5]" />
            </div>
            <div className="relative z-20 flex flex-col h-full justify-between">
              <div>
                <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2 block">Application 01</span>
                <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                  Lattice <ExternalLink className="w-5 h-5 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed max-w-[280px]">
                  Access the Lattice application. Manage your data, analyze structures, and power your workflow with precision.
                </p>
              </div>
              <div className="flex items-center text-indigo-400 font-semibold group-hover:translate-x-2 transition-transform mt-8">
                Launch Lattice
                <ArrowRight className="w-5 h-5 ml-2" />
              </div>
            </div>
          </a>

          {/* Card 2: Journals */}
          <a 
            href="https://journals.fadilmining.cloud"
            className="group relative overflow-hidden bg-slate-900/40 border border-slate-800 rounded-3xl p-8 transition-all hover:bg-slate-900/60 hover:border-blue-500/50 flex flex-col justify-between min-h-[280px]"
          >
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity pointer-events-none">
              <BookOpen className="w-24 h-24 text-blue-500 stroke-[1.5]" />
            </div>
            <div className="relative z-20 flex flex-col h-full justify-between">
              <div>
                <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-2 block">Application 02</span>
                <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                  Fadil Cari Jurnal <ExternalLink className="w-5 h-5 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed max-w-[280px]">
                  Your comprehensive journal search engine. Discover, organize, and access academic papers effortlessly.
                </p>
              </div>
              <div className="flex items-center text-blue-400 font-semibold group-hover:translate-x-2 transition-transform mt-8">
                Search Journals
                <ArrowRight className="w-5 h-5 ml-2" />
              </div>
            </div>
          </a>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-8 md:px-16 py-8 flex flex-col md:flex-row items-center justify-between border-t border-slate-900 bg-slate-950/80 z-10 relative mt-auto">
        <div className="flex gap-8 text-xs font-semibold text-slate-500 uppercase tracking-[0.2em] mb-4 md:mb-0">
          <div className="flex items-center gap-2">
            <span className="text-indigo-500">LAT</span> 103.247.10.69
          </div>
          <div className="flex items-center gap-2">
            <span className="text-blue-500">JRN</span> REVERSE-PROXY:3000
          </div>
        </div>
        <div className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Fadil Mining Cloud &bull; Built with Caddy Server
        </div>
      </footer>
    </div>
  );
}
