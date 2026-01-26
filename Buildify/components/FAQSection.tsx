import React, { useState } from 'react';
import { ChevronDown, Zap, Palette, Layout, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: <Zap size={24} />,
    title: "1. Ideate",
    desc: "Input a simple concept. Our Gemini-powered engine validates the market and drafts a strategy instantly."
  },
  {
    icon: <Palette size={24} />,
    title: "2. Create",
    desc: "Generate professional logos, brand identities, and cinematic videos with a single click."
  },
  {
    icon: <Layout size={24} />,
    title: "3. Launch",
    desc: "Get a complete UI/UX design system and export your assets to kickstart your digital presence."
  }
];

const faqs = [
  {
    question: "What makes Buildify different from other tools?",
    answer: "Buildify isn't just a logo maker or a chatbot. It's a comprehensive business builder that integrates strategy, branding, visual asset generation (Images & Video), and UI/UX design into one seamless workflow powered by Google's latest Gemini 2.5 models."
  },
  {
    question: "Do I need design skills to use this?",
    answer: "Not at all! Buildify is designed for entrepreneurs, not just designers. Our AI handles the heavy lifting of color theory, typography, and composition, giving you professional results instantly."
  },
  {
    question: "Can I use the generated assets commercially?",
    answer: "Yes! Once you generate and download your assets (Logos, Brand Kits, etc.), you have full commercial rights to use them for your business."
  },
  {
    question: "What AI models does Buildify use?",
    answer: "We leverage a suite of powerful models: Gemini 2.5 Flash for reasoning and strategy, Imagen for high-fidelity image generation, and Veo for cinematic video creation."
  },
  {
    question: "Is there a free tier?",
    answer: "Yes, our Free plan allows you to create up to 3 projects and generate basic assets. For advanced features like 4K video and unlimited projects, check out our Growth plan."
  }
];

interface FAQSectionProps {
  onContactSupport?: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onContactSupport }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full max-w-6xl mx-auto py-24 space-y-24 animate-fadeIn border-t border-slate-800/50 mt-12">
      
      {/* How it Works Section */}
      <div className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">From Idea to Empire</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">Buildify streamlines the chaotic process of starting a business into three simple, powerful steps.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative px-4">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-indigo-500/0 via-indigo-500/30 to-indigo-500/0 -z-10"></div>

          {steps.map((step, i) => (
            <div key={i} className="relative group">
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl relative z-10 h-full hover:-translate-y-2 transition-transform duration-300 shadow-2xl shadow-black/50 hover:shadow-indigo-500/10">
                <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 shadow-inner">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="grid md:grid-cols-12 gap-12 px-4">
        <div className="md:col-span-5 space-y-8">
           <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">Your Questions,<br/>Answered.</h2>
           <p className="text-slate-400 text-lg">Everything you need to know about building your business with Buildify's AI suite.</p>
           
           <div className="p-8 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 rounded-3xl border border-indigo-500/20 backdrop-blur-sm">
              <h4 className="font-bold text-white mb-2 text-lg">Still curious?</h4>
              <p className="text-slate-400 mb-6 leading-relaxed">Our support team and AI consultants are available 24/7 to help you launch your dream.</p>
              <button 
                onClick={onContactSupport}
                className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-indigo-50 transition-colors shadow-lg shadow-white/5"
              >
                Contact Support <ArrowRight size={16} />
              </button>
           </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                openIndex === idx 
                  ? 'bg-slate-800/40 border-indigo-500/40 shadow-lg' 
                  : 'bg-slate-900/20 border-slate-800 hover:border-slate-700 hover:bg-slate-800/30'
              }`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={`font-semibold text-lg transition-colors ${openIndex === idx ? 'text-white' : 'text-slate-300'}`}>
                  {faq.question}
                </span>
                <div className={`p-1 rounded-full transition-colors duration-300 ${openIndex === idx ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-500'}`}>
                    <ChevronDown 
                    size={20} 
                    className={`transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`}
                    />
                </div>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === idx ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};