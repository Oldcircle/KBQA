import React from 'react';
import { Network, Brain, ArrowRight } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section className="relative h-full w-full flex flex-col items-center justify-center overflow-hidden bg-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-white to-white"></div>
      
      <div className="max-w-5xl mx-auto px-4 text-center z-10">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wide mb-8">
          <Brain className="w-3 h-3" />
          Interactive Presentation
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight mb-8 leading-[1.1]">
          Seeking Trustworthy<br />
          Reasoning for AI on <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Knowledge Graphs</span>
        </h1>

        <p className="max-w-2xl mx-auto text-xl text-gray-500 mb-12 leading-relaxed">
          The evolution from "Hallucination" to "100% Faithful Reasoning".
          <br/>
          <span className="text-base text-gray-400 mt-2 block">Exploring ChatKBQA, GNN-RAG, and GCR Frameworks.</span>
        </p>

        <button 
          onClick={onStart}
          className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white text-lg font-medium rounded-full hover:bg-blue-600 transition-all shadow-xl hover:shadow-blue-500/20"
        >
          开始演示 (Start)
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

      </div>

      {/* Background Graphic Elements */}
      <div className="absolute bottom-0 w-full h-1/3 opacity-30 pointer-events-none">
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-blue-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-200 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;