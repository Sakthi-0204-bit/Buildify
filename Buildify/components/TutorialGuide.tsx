import React from 'react';
import { AppRoute } from '../types';
import { CheckCircle, X } from 'lucide-react';
import { setTutorialMode } from '../services/geminiService';

interface Props {
  currentRoute: AppRoute;
  onClose: () => void;
}

export const TutorialGuide: React.FC<Props> = ({ currentRoute, onClose }) => {
  const getStepContent = () => {
    switch (currentRoute) {
      case AppRoute.HOME:
        return {
          title: "Welcome to Buildify!",
          text: "This guided tutorial will show you how to build a business from scratch using AI. To begin, click the big 'Start New Project' button.",
          step: 1,
          total: 6
        };
      case AppRoute.IDEA:
        return {
          title: "Step 1: Strategy",
          text: "We've pre-filled a 'Coffee Shop' concept for you. Click 'Validate Idea' to see how AI analyzes market trends and competitors.",
          step: 2,
          total: 6
        };
      case AppRoute.IDENTITY:
        return {
          title: "Step 2: Brand Identity",
          text: "Now that we have a plan, let's name it. Click 'Generate Brand Identity' to get creative name and tagline options.",
          step: 3,
          total: 6
        };
      case AppRoute.STUDIO:
        return {
          title: "Step 3: Visual Assets",
          text: "A brand needs a look. Try clicking 'Create Logo' to generate a logo for your coffee shop using the pre-filled prompt.",
          step: 4,
          total: 6
        };
      case AppRoute.UI_SUGGESTION:
        return {
          title: "Step 4: Digital Presence",
          text: "Finally, let's design the website. Click 'Generate Design System' to get a complete color palette and layout strategy.",
          step: 5,
          total: 6
        };
      case AppRoute.OVERVIEW:
        return {
          title: "Tutorial Complete! 🎉",
          text: "You've built a full business case! You can now explore the app freely. Click 'Finish Tutorial' to switch to normal mode.",
          step: 6,
          total: 6,
          isLast: true
        };
      default:
        return null;
    }
  };

  const content = getStepContent();
  if (!content) return null;

  const handleClose = () => {
    setTutorialMode(false);
    onClose();
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 max-w-sm w-full animate-fadeIn">
      <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-2xl border border-indigo-400/50 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 blur-[50px] rounded-full pointer-events-none"></div>
        
        {!content.isLast && (
            <button 
                onClick={handleClose} 
                className="absolute top-4 right-4 text-indigo-200 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                title="Exit Tutorial"
            >
                <X size={16} />
            </button>
        )}

        <div className="flex justify-between items-start mb-4">
           <div className="flex items-center gap-2">
             <div className="bg-white/20 p-1.5 rounded-lg">
                <span className="text-xl">🎓</span>
             </div>
             <span className="font-bold text-sm tracking-wide uppercase">Tutorial Mode</span>
           </div>
           <span className="text-xs font-medium bg-indigo-800/50 px-2 py-1 rounded border border-indigo-400/30">
             {content.step} / {content.total}
           </span>
        </div>

        <h3 className="text-xl font-bold mb-2">{content.title}</h3>
        <p className="text-indigo-100 text-sm leading-relaxed mb-6">
          {content.text}
        </p>

        {content.isLast ? (
             <button 
               onClick={handleClose}
               className="w-full bg-white text-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2 shadow-lg"
             >
               <CheckCircle size={18} /> Finish Tutorial
             </button>
        ) : (
            <div className="flex items-center gap-2 text-xs text-indigo-200 font-medium">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                <span>Follow the instructions on screen</span>
            </div>
        )}
      </div>
    </div>
  );
};