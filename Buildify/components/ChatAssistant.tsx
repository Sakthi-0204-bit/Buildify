import React, { useState, useEffect, useRef } from 'react';
import { createChat } from '../services/geminiService';
import { Project, Message } from '../types';
import { GenerateContentResponse } from '@google/genai';
import TextType from './TextType';
import { Loader } from './Loader';

interface Props {
  project: Project;
}

export const ChatAssistant: React.FC<Props> = ({ project }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatRef = useRef<any>(null);
  
  // Refs for scrolling
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Initialize Chat Session with context
  useEffect(() => {
    try {
      const context = `Project Name: ${project.name}. Idea: ${project.data.idea}. Industry: ${project.data.industry}. Description: ${project.data.description}`;
      chatRef.current = createChat(context);
      setMessages([{
        role: 'model',
        text: `Hi! I'm your AI assistant for "${project.name || 'your project'}". How can I help you build your business today?`
      }]);
    } catch (e: any) {
      setMessages([{ role: 'model', text: `Error initializing chat: ${e.message}. Please check your API key.` }]);
    }
  }, [project.id]);

  const scrollToBottom = (instant = false) => {
    messagesEndRef.current?.scrollIntoView({ behavior: instant ? 'auto' : 'smooth' });
  };

  // Auto-scroll when messages change (new message added)
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-scroll when content resizes (e.g. while TextType is animating)
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      // Use instant scrolling during streaming/typing to avoid jitter
      scrollToBottom(true);
    });

    if (messagesContainerRef.current) {
      observer.observe(messagesContainerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSend = async () => {
    if (!input.trim() || !chatRef.current) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const result: GenerateContentResponse = await chatRef.current.sendMessage({ message: userMsg.text });
      setMessages(prev => [...prev, { role: 'model', text: result.text || "I couldn't generate a response." }]);
    } catch (e: any) {
      setMessages(prev => [...prev, { role: 'model', text: `Error: ${e.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-slate-900/80 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden backdrop-blur-md">
      <div className="bg-indigo-900/20 p-4 border-b border-indigo-500/20 flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-lg">
            <span className="text-xl text-white">🤖</span>
        </div>
        <div>
          <h3 className="font-bold text-white">Project Assistant</h3>
          <p className="text-xs text-indigo-300">Context: {project.name || 'Untitled'}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
        <div ref={messagesContainerRef} className="space-y-6">
            {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl shadow-md text-sm whitespace-pre-wrap leading-relaxed ${
                msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-sm' 
                    : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-sm'
                }`}>
                {msg.role === 'model' && idx === messages.length - 1 ? (
                    <TextType 
                        text={msg.text} 
                        loop={false} 
                        typingSpeed={15} 
                        cursorCharacter="|"
                        hideCursorWhileTyping={false}
                    />
                ) : (
                    msg.text
                )}
                </div>
            </div>
            ))}
            {loading && (
            <div className="flex justify-start">
                <div className="bg-slate-800 px-4 py-3 rounded-2xl border border-slate-700 rounded-tl-none">
                <Loader size="20px" color="#94a3b8" />
                </div>
            </div>
            )}
        </div>
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-slate-900 border-t border-slate-800 flex justify-center">
         <div className="messageBox">
            <div className="fileUploadWrapper">
              <label htmlFor="file">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 337 337">
                  <circle
                    strokeWidth="20"
                    stroke="#6c6c6c"
                    fill="none"
                    r="158.5"
                    cy="168.5"
                    cx="168.5"
                  ></circle>
                  <path
                    strokeLinecap="round"
                    strokeWidth="25"
                    stroke="#6c6c6c"
                    d="M167.759 79V259"
                  ></path>
                  <path
                    strokeLinecap="round"
                    strokeWidth="25"
                    stroke="#6c6c6c"
                    d="M79 167.138H259"
                  ></path>
                </svg>
                <span className="tooltip-upload">Add an image</span>
              </label>
              <input type="file" id="file" name="file" />
            </div>
            <input 
              required 
              placeholder="Message..." 
              type="text" 
              id="messageInput"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              disabled={loading}
              autoComplete="off"
            />
            <button 
              id="sendButton" 
              onClick={handleSend}
              disabled={loading || !input.trim()}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 664 663">
                <path
                  fill="none"
                  d="M646.293 331.888L17.7538 17.6187L155.245 331.888M646.293 331.888L17.753 646.157L155.245 331.888M646.293 331.888L318.735 330.228L155.245 331.888"
                ></path>
                <path
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="33.67"
                  stroke="#6c6c6c"
                  d="M646.293 331.888L17.7538 17.6187L155.245 331.888M646.293 331.888L17.753 646.157L155.245 331.888M646.293 331.888L318.735 330.228L155.245 331.888"
                ></path>
              </svg>
            </button>
          </div>
      </div>
    </div>
  );
};