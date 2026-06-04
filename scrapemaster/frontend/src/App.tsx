import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import JobWizard from './components/JobWizard';
import { jobService } from './services/api';

function App() {
  const [showWizard, setShowWizard] = useState(false);
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    try {
      const data = await jobService.getAll();
      setJobs(data);
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
    const interval = setInterval(fetchJobs, 10000); // Poll every 10s
    return () => clearInterval(interval);
  }, []);

  const runJob = async (id: number) => {
    try {
      await jobService.run(id);
      fetchJobs();
    } catch (err) {
      alert("Failed to start job");
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Welcome Back, Chief.</h2>
            <p className="text-slate-400">Manage your automated scraping campaigns from one central location.</p>
          </div>
          <button 
             onClick={() => setShowWizard(true)}
             className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-indigo-500/40 active:scale-95"
          >
            + Launch New Agent
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: 'Active Jobs', val: jobs.filter(j => j.status === 'running').length, color: 'indigo' },
            { label: 'Total Jobs', val: jobs.length, color: 'emerald' },
            { label: 'System Health', val: '99.8%', color: 'rose' }
          ].map((stat, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all group">
              <p className="text-sm font-medium text-slate-500 group-hover:text-slate-400 mb-1">{stat.label}</p>
              <h3 className="text-4xl font-bold">{stat.val}</h3>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
            <h3 className="text-lg font-semibold">Intelligence Campaigns</h3>
          </div>
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-12 text-center text-slate-500">Loading agents...</div>
            ) : (
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-950 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-4 font-semibold">Agent Name</th>
                    <th className="px-6 py-4 font-semibold">Target</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold">Latest Yield</th>
                    <th className="px-6 py-4 font-semibold">Operations</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {jobs.map((job) => (
                    <tr key={job.id} className="hover:bg-slate-950/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-100">{job.name}</div>
                        <div className="text-xs text-slate-500">ID: {job.id}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-400 truncate max-w-[200px]">{job.url}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-semibold border ${
                          job.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                          job.status === 'running' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse' :
                          'bg-slate-500/10 text-slate-400 border-slate-500/20'
                        }`}>
                          {job.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-slate-300">{job.result_count} items</td>
                      <td className="px-6 py-4 space-x-3">
                        <button 
                          onClick={() => runJob(job.id)}
                          className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold"
                        >
                          Execute
                        </button>
                        <button className="text-slate-500 hover:text-rose-400 text-sm font-semibold transition-colors">
                          Terminate
                        </button>
                      </td>
                    </tr>
                  ))}
                  {jobs.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                        No active agents found. Deploy your first one!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {showWizard && (
        <JobWizard 
          onClose={() => setShowWizard(false)} 
          onSuccess={fetchJobs}
        />
      )}
    </Layout>
  );
}

export default App;
