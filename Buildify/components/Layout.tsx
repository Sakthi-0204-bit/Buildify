import React, { useMemo, useState } from 'react';
import { AppRoute, User } from '../types';
import Dock from './Dock';
import Aurora from './Aurora';
import { AuthModal } from './AuthModal';
import { TutorialGuide } from './TutorialGuide';
import { 
  Home, 
  FolderOpen, 
  Lightbulb, 
  Palette, 
  Wand2, 
  LayoutTemplate, 
  Bot, 
  Mic, 
  CreditCard,
  Settings,
  User as UserIcon
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
  user: User | null;
  onLogin: (name: string, email: string) => void;
  isTutorial: boolean;
  onCloseTutorial: () => void;
  onOpenSupport?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentRoute, setRoute, user, onLogin, isTutorial, onCloseTutorial, onOpenSupport }) => {
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');

  const dockItems = useMemo(() => [
    { id: AppRoute.HOME, label: 'Home', icon: <Home size={22} />, onClick: () => setRoute(AppRoute.HOME) },
    { id: AppRoute.PROJECTS, label: 'Projects', icon: <FolderOpen size={22} />, onClick: () => setRoute(AppRoute.PROJECTS) },
    { id: AppRoute.IDEA, label: 'Strategy', icon: <Lightbulb size={22} />, onClick: () => setRoute(AppRoute.IDEA) },
    { id: AppRoute.IDENTITY, label: 'Identity', icon: <Palette size={22} />, onClick: () => setRoute(AppRoute.IDENTITY) },
    { id: AppRoute.STUDIO, label: 'Studio', icon: <Wand2 size={22} />, onClick: () => setRoute(AppRoute.STUDIO) },
    { id: AppRoute.UI_SUGGESTION, label: 'UI Design', icon: <LayoutTemplate size={22} />, onClick: () => setRoute(AppRoute.UI_SUGGESTION) },
    { id: AppRoute.CHAT, label: 'Assistant', icon: <Bot size={22} />, onClick: () => setRoute(AppRoute.CHAT) },
    { id: AppRoute.CONSULTANT, label: 'Voice', icon: <Mic size={22} />, onClick: () => setRoute(AppRoute.CONSULTANT) },
    { id: AppRoute.SUBSCRIPTION, label: 'Upgrade', icon: <CreditCard size={22} />, onClick: () => setRoute(AppRoute.SUBSCRIPTION) },
    { id: AppRoute.SETTINGS, label: 'Settings', icon: <Settings size={22} />, onClick: () => setRoute(AppRoute.SETTINGS) },
  ], [setRoute]);

  const openAuth = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#020205] text-slate-100 relative overflow-hidden flex selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Dynamic Background Ambience with Aurora */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#020205]">
             <Aurora
                colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
                blend={0.5}
                amplitude={1.0}
            />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020205]/40 to-[#020205]" />
      </div>

      {/* Tutorial Overlay */}
      {isTutorial && (
        <TutorialGuide currentRoute={currentRoute} onClose={onCloseTutorial} />
      )}

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 w-full max-w-[1400px] mx-auto p-6 md:p-8 pb-10 overflow-y-auto h-screen scroll-smooth custom-scrollbar">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between py-2 min-h-[56px]">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setRoute(AppRoute.HOME)}>
                {/* Only show Logo and Name on Home tab */}
                {currentRoute === AppRoute.HOME && (
                  <>
                     <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg shadow-white/5 border border-slate-300 p-1.5">
                        <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 3V21" stroke="black" strokeWidth="3" strokeLinecap="square"/>
                            <path d="M6 3H13L17 7L13 11H6" stroke="black" strokeWidth="3" strokeLinecap="square" strokeLinejoin="bevel"/>
                            <path d="M6 13H14L18 17L14 21H6" stroke="black" strokeWidth="3" strokeLinecap="square" strokeLinejoin="bevel"/>
                        </svg>
                     </div>
                      <div>
                          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-1">
                            Buildify
                          </h1>
                      </div>
                  </>
                )}
            </div>

            <div className="flex items-center gap-4">
                {isTutorial && (
                    <div className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-xs font-bold border border-indigo-500/30 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
                        TUTORIAL MODE
                    </div>
                )}

                {currentRoute === AppRoute.PROJECTS && (
                    <div className="text-xs font-medium text-slate-400 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                        Dashboard
                    </div>
                )}

                {/* Support Button (Only on Home Tab) */}
                {currentRoute === AppRoute.HOME && (
                  <div className="tooltip-wrapper" onClick={onOpenSupport}>
                    <ul className="tooltip-container">
                      <li style={{ "--i": "1.1s" } as any} className="nav-link">
                        <div className="tooltip-tab cursor-pointer">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ fill: "none" }}
                            fill="none"
                            viewBox="0 0 16 16"
                            height="16"
                            width="16"
                          >
                            <path
                              strokeLinejoin="round"
                              strokeLinecap="round"
                              stroke="#ffffff"
                              d="M1 10V8C1 2.5 6 1 8 1C10 1 15 2.5 15 8V10M1 10C1 10.5552 1 11.1543 1.0984 11.6204C1.24447 12.3122 2 13 3 13C4 13 4.75553 12.3122 4.9016 11.6204C5 11.1543 5 10.5552 5 10C5 9.44485 5 8.84565 4.9016 8.37961C4.75553 7.68776 4 7 3 7C2 7 1.24447 7.68776 1.0984 8.37961C1 8.84565 1 9.44485 1 10ZM15 10C15 10.5552 15 11.1543 14.9016 11.6204C14.7555 12.3122 14 13 13 13C12 13 11.2445 12.3122 11.0984 11.6204C11 11.1543 11 10.5552 11 10C11 9.44485 11 8.84565 11.0984 8.37961C11.2445 7.68776 12 7 13 7C14 7 14.7555 7.68776 14.9016 8.37961C15 8.84565 15 9.44485 15 10ZM15 10C15 15.5 12.5 15 8 15"
                            ></path>
                          </svg>
                          Support
                        </div>
                        <div className="tooltip">
                          <ul className="tooltip-menu-with-icon">
                            <li className="tooltip-link">
                              <a className="tooltip-links" href="#">
                                <svg
                                  aria-hidden="true"
                                  role="img"
                                  height="16"
                                  width="16"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="m4.6.7 1.6 1.7c.6.6.7 1.6 0 2.2C5 6.1 5 6.4 7.2 8.7c2.4 2.4 2.7 2.4 4.2 1 .6-.5 1.6-.5 2.2 0l1.7 1.7v.1c.6.5.6 1.5 0 2.1v.1c-1.4 1.4-2.5 2-3.8 2h-.7c-1.6-.3-3.4-1.6-6.1-4.4C-.5 6.1-1 4 2.3.7 2.9.1 3.9.1 4.6.7m-1.2.4c-.2 0-.4.1-.5.3C.1 4 .5 5.9 5.3 10.7s6.6 5.2 9.3 2.4l.2.1-.2-.1c.3-.3.3-.7.1-1L13 10.4a.7.7 0 0 0-1 0c-1.9 1.8-2.7 1.6-5.3-1C4 6.6 3.8 5.8 5.6 4c.3-.3.3-.7 0-1L3.9 1.3a.7.7 0 0 0-.5-.2"
                                    fillRule="evenodd"
                                    fill="#FFF"
                                  ></path>
                                </svg>
                                000-000-1111
                              </a>
                            </li>
                            <li className="tooltip-link">
                              <a className="tooltip-links" href="#">
                                <svg
                                  aria-hidden="true"
                                  role="img"
                                  viewBox="0 0 13.971 13.971"
                                  height="16"
                                  width="16"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <defs></defs>
                                  <g id="support-clock_svg__clock">
                                    <path
                                      className="support-clock_svg__support-clock-cls-1"
                                      d="M6.985 13.97a6.985 6.985 0 1 1 6.986-6.985 6.993 6.993 0 0 1-6.986 6.986zm0-13.47a6.485 6.485 0 1 0 6.486 6.485A6.493 6.493 0 0 0 6.985.5"
                                    ></path>
                                    <path
                                      className="support-clock_svg__support-clock-cls-1"
                                      d="M11.1 7.235H6.986a.25.25 0 0 1-.25-.25V1.972a.25.25 0 1 1 .5 0v4.763h3.866a.25.25 0 0 1 0 .5z"
                                    ></path>
                                  </g>
                                </svg>
                                8:30AM - 5PM PST
                              </a>
                            </li>
                            <li className="tooltip-link">
                              <a className="tooltip-links" href="#">
                                <svg
                                  aria-hidden="true"
                                  role="img"
                                  viewBox="0 0 18.2 13.342"
                                  height="16"
                                  width="16"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    style={{ fill: "#fff" }}
                                    d="M17.9 0H.3a.3.3 0 0 0-.3.3v12.742a.3.3 0 0 0 .3.3h17.6a.3.3 0 0 0 .3-.3V.3a.3.3 0 0 0-.3-.3M.85.5h16.554L9.101 6.364Zm6.983 5.576 1.124.799a.25.25 0 0 0 .29 0l1.527-1.08-.133.13 6.719 6.917H.956ZM.5 12.59V.867l6.918 4.915Zm10.533-6.978L17.7.902v11.574ZM.539.5.5.554V.5Z"
                                  ></path>
                                </svg>
                                uiverse.io
                              </a>
                            </li>
                          </ul>
                        </div>
                      </li>
                    </ul>
                  </div>
                )}
                
                {/* Auth Buttons or User Profile */}
                {user ? (
                   <div 
                      onClick={() => setRoute(AppRoute.SETTINGS)}
                      className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-1 pr-3 rounded-full transition-colors border border-transparent hover:border-white/10"
                   >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white">
                        {user.name.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-slate-200 hidden md:block">{user.name}</span>
                   </div>
                ) : (
                  currentRoute === AppRoute.HOME && (
                    <div className="flex items-center gap-3">
                        <button 
                          onClick={() => openAuth('signin')}
                          className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                        >
                          Sign In
                        </button>
                        <button 
                          onClick={() => openAuth('signup')}
                          className="text-sm font-medium bg-white text-black px-4 py-2 rounded-full hover:bg-indigo-50 transition-colors shadow-lg shadow-white/10"
                        >
                            Sign Up
                        </button>
                    </div>
                  )
                )}
            </div>
        </header>

        {children}
      </main>

      <Dock 
        items={dockItems} 
        activeId={currentRoute} 
        baseItemSize={48} 
        magnification={70}
        orientation="vertical"
      />

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
        onLogin={onLogin}
        mode={authMode}
      />
    </div>
  );
};

export default Layout;