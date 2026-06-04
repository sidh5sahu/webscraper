import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            ScrapeMaster Pro
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="flex items-center space-x-3 p-3 rounded-lg bg-slate-900 border border-slate-800 shadow-lg shadow-indigo-500/10">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            <span>Dashboard</span>
          </a>
          <a href="#" className="flex items-center space-x-3 p-3 rounded-lg text-slate-400 hover:bg-slate-900 hover:text-slate-100 transition-all">
            <span className="w-2 h-2 rounded-full bg-transparent border border-slate-700"></span>
            <span>All Jobs</span>
          </a>
          <a href="#" className="flex items-center space-x-3 p-3 rounded-lg text-slate-400 hover:bg-slate-900 hover:text-slate-100 transition-all">
            <span className="w-2 h-2 rounded-full bg-transparent border border-slate-700"></span>
            <span>Settings</span>
          </a>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center space-x-3 p-2">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold font-mono">
              AD
            </div>
            <div>
              <p className="text-sm font-medium">Admin User</p>
              <p className="text-xs text-slate-500">Free Tier</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-950/50 backdrop-blur-xl z-10">
          <div className="flex items-center space-x-4">
            <p className="text-sm text-slate-400">System Status:</p>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span>
              Online
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold transition-all shadow-lg shadow-indigo-500/20 active:scale-95">
              + New Scrape Job
            </button>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-8">
          {children}
        </section>
      </main>
    </div>
  );
};

export default Layout;
