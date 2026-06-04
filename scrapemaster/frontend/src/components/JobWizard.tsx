import React, { useState } from 'react';

interface JobWizardProps {
  onClose: () => void;
  onSuccess: () => void;
}

const JobWizard: React.FC<JobWizardProps> = ({ onClose, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    selectors: [{ key: '', value: '' }]
  });

  const addSelector = () => {
    setFormData({
      ...formData,
      selectors: [...formData.selectors, { key: '', value: '' }]
    });
  };

  const updateSelector = (index: number, field: 'key' | 'value', val: string) => {
    const newSelectors = [...formData.selectors];
    newSelectors[index][field] = val;
    setFormData({ ...formData, selectors: newSelectors });
  };

  const handleSubmit = async () => {
    // API Call would go here
    console.log("Submitting:", formData);
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-slate-800 bg-slate-900/50">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold">New Scraper Mission</h3>
            <div className="flex space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className={`h-1.5 w-12 rounded-full ${step >= i ? 'bg-indigo-500' : 'bg-slate-800'}`} />
              ))}
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Internal Project Name</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="e.g. Amazon Electronics Price Monitor"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Target Intelligence URL</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="https://..."
                  value={formData.url}
                  onChange={(e) => setFormData({...formData, url: e.target.value})}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4">
              <p className="text-sm text-slate-400">Define the CSS or XPath selectors for the data points you want to capture.</p>
              {formData.selectors.map((s, idx) => (
                <div key={idx} className="flex space-x-4">
                  <input 
                    type="text" 
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-3 outline-none"
                    placeholder="Field Name (e.g. price)"
                    value={s.key}
                    onChange={(e) => updateSelector(idx, 'key', e.target.value)}
                  />
                  <input 
                    type="text" 
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-3 outline-none"
                    placeholder="Selector (e.g. span.price)"
                    value={s.value}
                    onChange={(e) => updateSelector(idx, 'value', e.target.value)}
                  />
                </div>
              ))}
              <button 
                onClick={addSelector}
                className="text-indigo-400 hover:text-indigo-300 text-sm font-medium"
              >
                + Add Data Point
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-2">Ready for Deployment</h4>
              <p className="text-slate-400">Your configuration is locked. We'll start the engine as soon as you confirm.</p>
            </div>
          )}
        </div>

        <div className="p-6 flex justify-between bg-slate-950/30">
          <button 
            onClick={onClose}
            className="px-6 py-2 text-slate-400 hover:text-slate-100 transition-colors"
          >
            Cancel
          </button>
          <div className="flex space-x-4">
            {step > 1 && (
              <button 
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 border border-slate-800 rounded-xl hover:bg-slate-900 transition-all"
              >
                Back
              </button>
            )}
            <button 
              onClick={() => step < 3 ? setStep(step + 1) : handleSubmit()}
              className="px-8 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20"
            >
              {step === 3 ? 'Deploy Agent' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobWizard;
