import React from 'react';
import { X, Phone, Clock, Globe, MessageSquare } from 'lucide-react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8 w-full max-w-md shadow-2xl animate-fadeIn">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors">
          <X size={20} />
        </button>
        
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <span className="text-indigo-500">🎧</span> Support Center
        </h2>
        <p className="text-slate-400 mb-6">
          Need help with your project? Our expert team is here to assist you.
        </p>

        <div className="space-y-4">
          <div className="bg-slate-800/50 p-4 rounded-xl flex items-center gap-4 border border-slate-700/50 hover:border-indigo-500/30 transition-colors group">
             <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-lg group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                <Phone size={20} />
             </div>
             <div>
                <div className="text-xs text-slate-500 uppercase font-semibold">Call Us</div>
                <div className="text-white font-medium">000-000-1111</div>
             </div>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-xl flex items-center gap-4 border border-slate-700/50 hover:border-purple-500/30 transition-colors group">
             <div className="p-3 bg-purple-500/10 text-purple-400 rounded-lg group-hover:bg-purple-500 group-hover:text-white transition-colors">
                <Clock size={20} />
             </div>
             <div>
                <div className="text-xs text-slate-500 uppercase font-semibold">Hours (PST)</div>
                <div className="text-white font-medium">8:30 AM - 5:00 PM</div>
             </div>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-xl flex items-center gap-4 border border-slate-700/50 hover:border-blue-500/30 transition-colors group">
             <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <Globe size={20} />
             </div>
             <div>
                <div className="text-xs text-slate-500 uppercase font-semibold">Web Portal</div>
                <div className="text-white font-medium">uiverse.io</div>
             </div>
          </div>
        </div>

        <button 
           onClick={onClose}
           className="w-full mt-8 bg-white text-slate-900 font-bold py-3.5 rounded-xl hover:bg-slate-200 transition-colors"
        >
           Close
        </button>
      </div>
    </div>
  );
};