import React from 'react';
import { AppRoute } from '../types';

interface StaticPageProps {
  type: string;
  onBack: () => void;
}

export const StaticPage: React.FC<StaticPageProps> = ({ type, onBack }) => {
  const getContent = () => {
    switch (type) {
      case AppRoute.ABOUT:
        return {
          title: "About Buildify",
          content: (
            <>
              <p className="mb-6 leading-relaxed">Buildify is a premier AI-driven business intelligence platform designed to streamline the venture creation process. By integrating state-of-the-art generative models, we provide a cohesive ecosystem for strategy formulation, brand identity development, and visual asset creation.</p>
              <p className="mb-6 leading-relaxed">Founded in 2026, our infrastructure leverages Google's Gemini 2.5 and Veo models to deliver enterprise-grade analytics and design capabilities. We are dedicated to reducing the technical barriers to entry for entrepreneurs worldwide.</p>
              <h3 className="text-xl font-bold text-white mt-8 mb-4">Our Mission</h3>
              <p className="leading-relaxed">To accelerate global innovation by providing scalable, intelligent tools that empower individuals to transform concepts into viable commercial entities with unprecedented efficiency.</p>
            </>
          )
        };
      case AppRoute.CAREERS:
        return {
          title: "Careers",
          content: (
            <>
              <p className="mb-6 leading-relaxed">We are seeking exceptional talent to join our engineering, product, and research teams. At Buildify, we are constructing the infrastructure for the next generation of digital businesses.</p>
              <h3 className="text-xl font-bold text-white mt-8 mb-4">Current Opportunities</h3>
              <div className="space-y-4">
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 className="font-bold text-white">Senior Machine Learning Engineer</h4>
                    <p className="text-sm text-slate-400">Specialization in LLM integration and multimodal processing.</p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 className="font-bold text-white">Full Stack Developer</h4>
                    <p className="text-sm text-slate-400">Expertise in React, TypeScript, and cloud infrastructure.</p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 className="font-bold text-white">Product Manager, Enterprise</h4>
                    <p className="text-sm text-slate-400">Driving roadmap for our high-scale business solutions.</p>
                </div>
              </div>
              <p className="mt-8 text-sm text-slate-400">To apply, please submit your CV and portfolio to careers@buildify.ai.</p>
            </>
          )
        };
      case AppRoute.BLOG:
        return {
          title: "Insights & News",
          content: (
            <>
              <div className="grid gap-6">
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-2">Leveraging Generative AI for Strategic Planning</h3>
                    <p className="text-sm text-slate-400 mb-4">March 15, 2026</p>
                    <p className="text-slate-300">An analysis of how Gemini 2.5 reduces market research latency by 80% compared to traditional methods.</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-2">The Future of Automated Brand Identity</h3>
                    <p className="text-sm text-slate-400 mb-4">February 28, 2026</p>
                    <p className="text-slate-300">Examining the impact of text-to-image models on corporate branding workflows and design consistency.</p>
                </div>
                 <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-2">Scalable Video Production with Veo</h3>
                    <p className="text-sm text-slate-400 mb-4">January 10, 2026</p>
                    <p className="text-slate-300">How businesses are utilizing high-fidelity video generation for marketing campaigns at scale.</p>
                </div>
              </div>
            </>
          )
        };
      case AppRoute.PRIVACY:
        return {
          title: "Privacy Policy",
          content: (
            <>
              <p className="mb-4 text-xs text-slate-500">Effective Date: March 1, 2026</p>
              <p className="mb-4 leading-relaxed">Buildify Inc. ("we," "us," or "our") respects your privacy and is committed to protecting your personal data. This Privacy Policy outlines our practices regarding data collection, processing, and storage.</p>
              <h3 className="text-lg font-bold text-white mt-6 mb-2">1. Information Collection</h3>
              <p className="mb-4 text-slate-300">We collect data necessary to provide our services, including account credentials, usage metrics, and content generated within the platform.</p>
              <h3 className="text-lg font-bold text-white mt-6 mb-2">2. Data Usage & AI Processing</h3>
              <p className="mb-4 text-slate-300">User inputs submitted for generation purposes are processed via secure APIs. We do not utilize customer data to train public foundation models without explicit authorization.</p>
              <h3 className="text-lg font-bold text-white mt-6 mb-2">3. Data Security</h3>
              <p className="text-slate-300">We implement enterprise-grade security measures, including encryption at rest and in transit, to safeguard your information.</p>
            </>
          )
        };
      case AppRoute.TERMS:
        return {
          title: "Terms of Service",
          content: (
            <>
              <p className="mb-4 leading-relaxed">These Terms of Service ("Terms") govern your access to and use of the Buildify platform. By accessing our services, you agree to be bound by these Terms.</p>
              <h3 className="text-lg font-bold text-white mt-6 mb-2">1. License Grant</h3>
              <p className="mb-4 text-slate-300">Subject to these Terms, Buildify grants you a non-exclusive, non-transferable, limited license to access and use the Service for your internal business operations.</p>
              <h3 className="text-lg font-bold text-white mt-6 mb-2">2. Intellectual Property Rights</h3>
              <p className="mb-4 text-slate-300">As between the parties, you retain all rights, title, and interest in and to any assets generated specifically for your projects using the Service, subject to the terms of third-party AI model providers.</p>
              <h3 className="text-lg font-bold text-white mt-6 mb-2">3. Limitation of Liability</h3>
              <p className="text-slate-300">To the maximum extent permitted by law, Buildify shall not be liable for any indirect, incidental, special, consequential, or punitive damages.</p>
            </>
          )
        };
      case AppRoute.COOKIES:
        return {
          title: "Cookie Policy",
          content: (
             <div className="space-y-6">
                <p className="leading-relaxed">This policy explains how we use cookies and similar technologies to recognize you when you visit our website. You can control your cookie preferences below.</p>
                
                <div className="flex items-center justify-between p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <div>
                        <div className="font-bold text-white">Strictly Necessary Cookies</div>
                        <div className="text-sm text-slate-400">Essential for the operation of the website. Cannot be disabled.</div>
                    </div>
                    <div className="text-xs text-slate-500 font-mono uppercase bg-slate-900 px-2 py-1 rounded">Always Active</div>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <div>
                        <div className="font-bold text-white">Performance & Analytics</div>
                        <div className="text-sm text-slate-400">Allow us to count visits and traffic sources to improve performance.</div>
                    </div>
                    <div className="w-10 h-6 bg-slate-600 rounded-full flex items-center justify-start px-1 cursor-pointer"><div className="w-4 h-4 bg-white rounded-full"></div></div>
                </div>
                
                <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-lg font-bold transition-colors">Save Preferences</button>
             </div>
          )
        };
      case AppRoute.ACCESSIBILITY:
        return {
          title: "Accessibility Statement",
          content: (
            <>
              <p className="mb-4 leading-relaxed">Buildify is committed to ensuring digital accessibility for individuals with disabilities. We are continuously improving the user experience for everyone and applying the relevant accessibility standards.</p>
              <h3 className="text-lg font-bold text-white mt-6 mb-2"> conformance Status</h3>
              <p className="mb-4 text-slate-300">The Web Content Accessibility Guidelines (WCAG) defines requirements for designers and developers to improve accessibility for people with disabilities. We are partially conformant with WCAG 2.1 level AA.</p>
              <h3 className="text-lg font-bold text-white mt-6 mb-2">Feedback</h3>
              <p className="text-slate-300">We welcome your feedback on the accessibility of Buildify. Please contact us at accessibility@buildify.ai if you encounter accessibility barriers.</p>
            </>
          )
        };
      default:
        return { title: "404 - Not Found", content: "The requested resource is not available." };
    }
  };

  const { title, content } = getContent();

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-fadeIn pb-24">
       <button 
         onClick={onBack}
         className="mb-8 flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium"
       >
         ← Return to Dashboard
       </button>
       
       <div className="bg-slate-900/50 p-8 md:p-12 rounded-3xl border border-slate-800 shadow-2xl backdrop-blur-sm">
          <h1 className="text-3xl font-bold text-white mb-8 border-b border-slate-800 pb-6">{title}</h1>
          <div className="prose prose-invert prose-lg max-w-none text-slate-300 font-light">
             {content}
          </div>
       </div>
    </div>
  );
};
