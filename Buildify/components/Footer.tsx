import React from 'react';
import { AppRoute } from '../types';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenSupport: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenSupport }) => {
  return (
    <footer className="w-full bg-[#0f1016] text-slate-300 py-12 px-4 border-t border-slate-800/50 mt-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center p-1">
                <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 3V21" stroke="black" strokeWidth="3" strokeLinecap="square"/>
                    <path d="M6 3H13L17 7L13 11H6" stroke="black" strokeWidth="3" strokeLinecap="square" strokeLinejoin="bevel"/>
                    <path d="M6 13H14L18 17L14 21H6" stroke="black" strokeWidth="3" strokeLinecap="square" strokeLinejoin="bevel"/>
                </svg>
            </div>
            <h3 className="text-white font-bold text-lg">Buildify</h3>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed">
            Build your business, beautifully. The all-in-one AI platform for entrepreneurs to ideate, design, and launch.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-white mb-4">Let us help</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <button onClick={() => onNavigate(AppRoute.SETTINGS)} className="hover:text-indigo-400 transition-colors text-left">
                Your Account
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate(AppRoute.PROJECTS)} className="hover:text-indigo-400 transition-colors text-left">
                Your Projects
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate(AppRoute.SUBSCRIPTION)} className="hover:text-indigo-400 transition-colors text-left">
                Pricing & Plans
              </button>
            </li>
            <li>
              <button onClick={onOpenSupport} className="hover:text-indigo-400 transition-colors text-left">
                Help Center
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-4">Our Company</h4>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => onNavigate(AppRoute.ABOUT)} className="hover:text-indigo-400 transition-colors text-left">About Buildify</button></li>
            <li><button onClick={() => onNavigate(AppRoute.CAREERS)} className="hover:text-indigo-400 transition-colors text-left">Careers</button></li>
            <li><button onClick={() => onNavigate(AppRoute.BLOG)} className="hover:text-indigo-400 transition-colors text-left">Blog</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-4">Our Policies</h4>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => onNavigate(AppRoute.PRIVACY)} className="hover:text-indigo-400 transition-colors text-left">Privacy Policy</button></li>
            <li><button onClick={() => onNavigate(AppRoute.TERMS)} className="hover:text-indigo-400 transition-colors text-left">Terms of Service</button></li>
            <li><button onClick={() => onNavigate(AppRoute.COOKIES)} className="hover:text-indigo-400 transition-colors text-left">Cookie Preferences</button></li>
            <li><button onClick={() => onNavigate(AppRoute.ACCESSIBILITY)} className="hover:text-indigo-400 transition-colors text-left">Accessibility</button></li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-slate-500 flex items-center gap-2">
           <span>© 2026 Buildify Inc.</span>
        </div>
      </div>
    </footer>
  );
};