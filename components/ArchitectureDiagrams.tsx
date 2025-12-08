import React, { useState, useEffect } from 'react';
import { ArrowRight, Database, Brain, Search, FileText, CheckCircle, XCircle, Shield, Network, Split, Share2, MessageSquare, Code, Puzzle, GitMerge, AlertOctagon, RefreshCw, AlertTriangle, Loader2, ScanSearch, Waypoints, Filter, MousePointerClick, Replace, Terminal, Layers, List, Play, PlayCircle, HelpCircle, Unplug, CloudFog, Anchor, Key, FileSearch, Target, FileKey, Magnet, Move, ArrowLeftRight, ChevronRight, ChevronLeft, PauseCircle, Construction, Hammer, Ruler, Cpu, Zap, Footprints, Coins, Clock, MapPin } from 'lucide-react';

export const KBQABasicsDiagram = () => (
  <div className="w-full p-6 bg-slate-50 border border-slate-200 rounded-xl relative overflow-hidden">
    <div className="absolute top-0 right-0 p-2 bg-slate-200 text-slate-800 text-xs font-bold rounded-bl-lg">Basic Concept</div>

    <div className="flex flex-col gap-8 mt-4">
      {/* 1. Knowledge Graph Representation */}
      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm relative">
          <p className="absolute top-2 left-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">The Knowledge Graph</p>
          <div className="flex items-center justify-center gap-2 md:gap-8 mt-4">
             {/* Node 1 */}
             <div className="flex flex-col items-center z-10 group">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-blue-100 border-2 border-blue-500 flex flex-col items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <Database className="w-4 h-4 text-blue-400 mb-1" />
                    <span className="text-[10px] md:text-xs font-bold text-center text-blue-900 leading-tight">Inception<br/>(Entity)</span>
                </div>
             </div>

             {/* Edge */}
             <div className="flex flex-col items-center relative w-24 md:w-40">
                <div className="h-0.5 bg-gray-300 w-full absolute top-1/2"></div>
                <span className="bg-white px-2 text-[10px] text-gray-500 z-10 border border-gray-200 rounded-full whitespace-nowrap">directed_by (Relation)</span>
                <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
             </div>

             {/* Node 2 */}
             <div className="flex flex-col items-center z-10 group">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-emerald-100 border-2 border-emerald-500 flex flex-col items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                     <span className="text-2xl">👨‍💼</span>
                    <span className="text-[10px] md:text-xs font-bold text-center text-emerald-900 leading-tight mt-1">Nolan<br/>(Entity)</span>
                </div>
             </div>
          </div>
      </div>
      
      {/* 2. The QA Process */}
      <div className="flex flex-col gap-2">
         <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">The KBQA Process</span>
            <div className="h-px bg-slate-200 flex-grow"></div>
         </div>
         
         <div className="flex flex-col md:flex-row items-center justify-between gap-3">
             <div className="flex-1 w-full p-3 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-blue-500 shrink-0" />
                <div className="min-w-0">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Input</p>
                    <p className="text-sm font-medium text-gray-900 truncate">"Who directed Inception?"</p>
                </div>
             </div>
             
             <ArrowRight className="text-gray-400 w-6 h-6 shrink-0 rotate-90 md:rotate-0" />
             
             <div className="flex-[2] w-full p-3 bg-slate-800 border border-slate-700 rounded-lg shadow-sm flex items-center gap-3 overflow-hidden">
                <Code className="w-5 h-5 text-purple-400 shrink-0" />
                 <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Structured Query</p>
                    <p className="text-xs font-mono text-green-400 break-words leading-tight w-full">SELECT ?x WHERE {'{'} Inception directed_by ?x {'}'}</p>
                </div>
             </div>
             
              <ArrowRight className="text-gray-400 w-6 h-6 shrink-0 rotate-90 md:rotate-0" />

             <div className="flex-none p-3 bg-emerald-50 border border-emerald-200 rounded-lg shadow-sm flex flex-col items-center justify-center min-w-[80px]">
                 <span className="text-[10px] text-emerald-600 font-bold uppercase mb-1">Answer</span>
                 <span className="text-emerald-900 font-bold">Nolan</span>
             </div>
         </div>
      </div>
    </div>
  </div>
);

export const TraditionalMethodDiagram = () => {
  // Scenario: 'ideal' = Michelle/Obama, 'error' = Apple Director (Ambiguous)
  const [scenario, setScenario] = useState<'ideal' | 'error'>('error');
  const [step, setStep] = useState(0);

  // Auto-play steps
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (step > 0 && step < 5) {
      const duration = step === 3 ? 3000 : 2000;
      timer = setTimeout(() => setStep(s => s + 1), duration);
    }
    return () => clearTimeout(timer);
  }, [step]);

  // Reset when scenario changes
  useEffect(() => {
    setStep(0);
  }, [scenario]);

  const runSimulation = () => setStep(1);

  // Data config
  const config = {
    ideal: {
        question: "Who is the wife of Obama?",
        entity: "Barack Obama",
        nerHighlight: "Barack Obama",
        relationHighlight: "wife",
        candidates: [
            { name: "Barack_Obama (Q76)", score: 0.98, type: "Person", isCorrect: true },
            { name: "Obama (City)", score: 0.45, type: "Location", isCorrect: false }
        ],
        subgraphCenter: { icon: "👨🏾‍⚖️", id: "Q76" },
        subgraphNodes: [
            { rel: "spouse", target: "Michelle", icon: "👩🏾", isAnswer: true },
            { rel: "office", target: "President", icon: "🏛️" },
            { rel: "birthPlace", target: "Honolulu", icon: "🏝️" }
        ],
        generatedQuery: "SELECT ?x WHERE { Q76 spouse ?x }",
        result: "Michelle",
        resultColor: "text-emerald-900"
    },
    error: {
        question: "Who is the director of Apple?",
        entity: "Apple",
        nerHighlight: "Apple",
        relationHighlight: "director",
        candidates: [
            { name: "Apple_Inc (Q312)", score: 0.92, type: "Company", isCorrect: false },
            { name: "Apple (Movie)", score: 0.35, type: "Film", isCorrect: true }
        ],
        subgraphCenter: { icon: "🍎", id: "Q312" }, // Wrong entity retrieved
        subgraphNodes: [
            { rel: "CEO", target: "Tim Cook", icon: "👨🏻‍💻", isAnswer: false },
            { rel: "founder", target: "Steve Jobs", icon: "👓" },
            { rel: "hq", target: "Cupertino", icon: "📍" }
        ],
        // Logic gen tries to map 'director' -> 'CEO' because 'director' edge doesn't exist for Company
        generatedQuery: "SELECT ?x WHERE { Q312 CEO ?x }", 
        result: "Tim Cook (Wrong)",
        resultColor: "text-red-600"
    }
  };

  const currentConfig = config[scenario];

  return (
    <div className="w-full bg-slate-50 border border-slate-200 rounded-xl relative flex flex-col overflow-hidden">
       {/* Header / Toggle */}
       <div className="absolute top-0 right-0 z-10 flex">
          <button 
            onClick={() => setScenario('ideal')}
            className={`px-3 py-2 text-xs font-bold transition-colors ${scenario === 'ideal' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
          >
            🟢 Ideal Path
          </button>
          <button 
            onClick={() => setScenario('error')}
            className={`px-3 py-2 text-xs font-bold rounded-bl-lg transition-colors ${scenario === 'error' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
          >
            🔴 Error Propagation
          </button>
       </div>

       {/* Main Visualization Area */}
       <div className="p-4 flex flex-col gap-6 md:h-[420px]">
          
          {/* STAGE 1 & 2: QUESTION & ENTITY LINKING */}
          <div className="flex gap-4 items-start h-1/3">
             {/* Question Box */}
             <div className={`flex-1 bg-white border-2 ${step === 1 ? 'border-blue-400 shadow-md scale-105' : 'border-gray-200'} rounded-xl p-4 transition-all duration-500 flex flex-col`}>
                 <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="w-4 h-4 text-blue-500" />
                    <span className="text-[10px] font-bold uppercase text-gray-500">1. Question Analysis</span>
                 </div>
                 <p className="text-base font-medium text-gray-800 leading-tight">
                    {currentConfig.question.split(' ').map((word, i) => {
                        const cleanWord = word.replace('?', '');
                        if (cleanWord === currentConfig.nerHighlight) return <span key={i} className={`mr-1 px-1 rounded ${step >= 1 ? 'bg-blue-100 text-blue-800 font-bold' : ''}`}>{word}</span>;
                        if (currentConfig.nerHighlight.includes(cleanWord)) return <span key={i} className={`mr-1 px-1 rounded ${step >= 1 ? 'bg-blue-100 text-blue-800 font-bold' : ''}`}>{word}</span>;
                        if (word === currentConfig.relationHighlight) return <span key={i} className="mr-1 underline decoration-pink-400 decoration-2">{word}</span>;
                        return <span key={i} className="mr-1">{word}</span>;
                    })}
                 </p>
                 {step >= 1 && (
                    <div className="mt-2 flex gap-2 animate-in fade-in slide-in-from-top-2">
                       <span className="text-[9px] bg-blue-600 text-white px-1.5 py-0.5 rounded">Entity Mention</span>
                       <span className="text-[9px] bg-pink-100 text-pink-600 px-1.5 py-0.5 rounded">Relation</span>
                    </div>
                 )}
             </div>

             <ArrowRight className={`w-6 h-6 self-center text-gray-300 transition-colors ${step >= 2 ? 'text-blue-500' : ''}`} />

             {/* Entity Retrieval Box */}
             <div className={`flex-1 bg-white border-2 ${step === 2 ? (scenario === 'error' ? 'border-red-400' : 'border-orange-400') + ' shadow-md scale-105' : 'border-gray-200'} rounded-xl p-4 transition-all duration-500 relative overflow-hidden`}>
                 <div className="flex items-center gap-2 mb-2">
                    <ScanSearch className={`w-4 h-4 ${scenario === 'error' ? 'text-red-500' : 'text-orange-500'}`} />
                    <span className="text-[10px] font-bold uppercase text-gray-500">2. Entity Retrieval</span>
                 </div>
                 
                 {step >= 2 ? (
                    <div className="space-y-2 animate-in fade-in zoom-in duration-300">
                       {currentConfig.candidates.map((cand, idx) => (
                           <div key={idx} className={`flex items-center justify-between p-2 border rounded-lg ${
                               idx === 0 // Top 1 is selected
                               ? (cand.isCorrect ? 'bg-green-50 border-green-200 ring-2 ring-green-100' : 'bg-red-50 border-red-200 ring-2 ring-red-100')
                               : 'bg-gray-50 border-gray-100 opacity-60'
                           }`}>
                              <div className="flex items-center gap-2">
                                 <Database className={`w-3 h-3 ${idx === 0 && !cand.isCorrect ? 'text-red-600' : 'text-gray-600'}`} />
                                 <div className="flex flex-col">
                                     <span className={`text-xs font-bold ${idx === 0 && !cand.isCorrect ? 'text-red-900' : 'text-gray-900'}`}>{cand.name}</span>
                                     <span className="text-[9px] text-gray-500">{cand.type}</span>
                                 </div>
                              </div>
                              <div className="text-right">
                                  <span className="block text-xs font-mono font-bold">{cand.score}</span>
                                  {idx === 0 && (
                                    <span className={`text-[8px] uppercase font-bold ${cand.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                                        {cand.isCorrect ? 'Selected' : 'Wrong Entity'}
                                    </span>
                                  )}
                              </div>
                           </div>
                       ))}
                    </div>
                 ) : (
                    <div className="text-xs text-gray-300 italic mt-4">Retrieving candidates...</div>
                 )}
             </div>
          </div>

          {/* STAGE 3: SUBGRAPH */}
          <div className="flex-1 flex gap-4 relative min-h-[140px]">
             {/* Connection Line */}
             <div className={`absolute top-0 left-1/4 w-0.5 h-8 -mt-8 bg-gray-300 z-0 transition-colors ${step >= 3 ? (scenario === 'error' ? 'bg-red-500' : 'bg-blue-500') : ''}`}></div>

             <div className={`w-full bg-slate-50 border-2 ${step === 3 ? 'border-purple-400 shadow-md' : 'border-slate-200'} rounded-xl p-4 transition-all duration-500 relative`}>
                <div className="absolute top-2 left-2 z-10 flex items-center gap-2">
                   <Network className="w-4 h-4 text-purple-600" />
                   <span className="text-[10px] font-bold uppercase text-gray-500">3. Subgraph Construction</span>
                </div>
                
                {step >= 3 && scenario === 'error' && (
                     <div className="absolute top-2 right-2 z-10 bg-red-100 text-red-800 text-[9px] px-2 py-1 rounded font-bold animate-pulse">
                        ⚠️ Subgraph built on WRONG entity
                     </div>
                )}

                {step >= 3 ? (
                   <div className="w-full h-full relative flex items-center mt-2 animate-in fade-in duration-700">
                      <svg className="absolute inset-0 w-full h-full pointer-events-none">
                         {currentConfig.subgraphNodes.map((_, i) => (
                             <line 
                               key={i}
                               x1="20%" y1="50%"
                               x2={i === 0 ? "70%" : i === 1 ? "80%" : "70%"}
                               y2={i === 0 ? "20%" : i === 1 ? "50%" : "80%"}
                               stroke="#cbd5e1" 
                               strokeWidth="2"
                               strokeDasharray="4 2"
                             />
                         ))}
                      </svg>

                      {/* Central Node - Left Side */}
                      <div className="absolute left-[20%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                         <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center shadow-lg bg-white ${scenario === 'error' ? 'border-red-500' : 'border-green-600'}`}>
                            <span className="text-2xl">{currentConfig.subgraphCenter.icon}</span>
                         </div>
                         <span className={`text-[10px] font-bold bg-white px-2 py-0.5 rounded mt-1 shadow-sm border ${scenario === 'error' ? 'text-red-700 border-red-200' : 'text-gray-700 border-gray-200'}`}>
                             {currentConfig.subgraphCenter.id}
                         </span>
                      </div>

                      {/* Expanding Relations - Right Side Fan Out */}
                      {currentConfig.subgraphNodes.map((node, i) => (
                          <div 
                            key={i} 
                            className="absolute z-20 flex flex-col items-center animate-in zoom-in duration-500"
                            style={{ 
                                left: i === 0 ? "70%" : i === 1 ? "80%" : "70%", 
                                top: i === 0 ? "20%" : i === 1 ? "50%" : "80%",
                                transform: "translate(-50%, -50%)",
                                animationDelay: `${i * 150}ms`
                            }}
                          >
                              <span className={`text-[9px] px-1.5 py-0.5 rounded border mb-1 whitespace-nowrap shadow-sm ${scenario === 'error' && node.isAnswer === false ? 'bg-red-50 text-red-700 border-red-200' : 'bg-white text-gray-600 border-gray-200'}`}>
                                  {node.rel}
                              </span>
                              <div className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center shadow-sm">
                                  {node.icon}
                              </div>
                              <span className="text-[9px] font-bold text-gray-600 bg-white/90 px-1 rounded mt-0.5 shadow-sm border border-gray-100">{node.target}</span>
                          </div>
                      ))}
                   </div>
                ) : (
                   <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <Waypoints className="w-12 h-12 opacity-20" />
                   </div>
                )}
             </div>
          </div>

          {/* STAGE 4 & 5: LOGIC GEN & EXECUTION */}
          <div className="flex gap-4 items-stretch h-1/4">
             {/* Logic Gen */}
             <div className={`flex-[2] bg-white border-2 ${step === 4 ? 'border-yellow-400 shadow-md' : 'border-gray-200'} rounded-xl p-3 flex flex-col justify-center transition-all duration-300`}>
                 <div className="flex items-center gap-2 mb-1">
                    <Filter className="w-4 h-4 text-yellow-600" />
                    <span className="text-[10px] font-bold uppercase text-gray-500">4. Logical Form Generation</span>
                 </div>
                 {step >= 4 ? (
                    <div className="animate-in fade-in slide-in-from-left duration-500">
                        <div className="flex items-center gap-2 text-xs mb-1 text-gray-600 flex-wrap">
                            <span>Input:</span>
                            <span className="font-mono bg-pink-100 px-1 rounded">{currentConfig.relationHighlight}</span>
                            <ArrowRight className="w-3 h-3" />
                            {scenario === 'error' ? (
                                <span className="font-mono bg-red-100 text-red-700 px-1 rounded border border-red-200">
                                    Mismatch! Forcing "CEO"
                                </span>
                            ) : (
                                <span className="font-mono bg-purple-100 px-1 rounded">predicate:{currentConfig.subgraphNodes[0].rel}</span>
                            )}
                        </div>
                        <div className="bg-slate-800 p-2 rounded text-[10px] font-mono text-green-400 overflow-x-auto whitespace-nowrap">
                            {currentConfig.generatedQuery}
                        </div>
                    </div>
                 ) : (
                    <div className="text-xs text-gray-300 text-center">Waiting for subgraph...</div>
                 )}
             </div>
             
             <ArrowRight className={`w-6 h-6 self-center text-gray-300 transition-colors ${step >= 5 ? (scenario === 'error' ? 'text-red-500' : 'text-green-500') : ''}`} />

             {/* Execution */}
             <div className={`flex-1 bg-white border-2 ${step === 5 ? (scenario === 'error' ? 'border-red-500 bg-red-50' : 'border-emerald-500 bg-emerald-50') + ' shadow-md scale-105' : 'border-gray-200'} rounded-xl p-3 flex flex-col items-center justify-center transition-all duration-300`}>
                 <span className={`text-[10px] font-bold uppercase mb-1 ${scenario === 'error' ? 'text-red-700' : 'text-emerald-700'}`}>5. Final Answer</span>
                 {step === 5 ? (
                    <div className={`text-sm font-bold animate-in zoom-in duration-300 text-center ${currentConfig.resultColor}`}>
                       {currentConfig.result}
                    </div>
                 ) : (
                    <div className="w-4 h-4 rounded-full bg-gray-200"></div>
                 )}
             </div>
          </div>

       </div>

       {/* Control Bar */}
       <div className="bg-white border-t border-slate-200 p-3 flex justify-between items-center z-20">
          <div className="flex gap-3">
             {step === 0 || step === 5 ? (
                <button 
                   onClick={runSimulation}
                   className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm"
                >
                   <Play className="w-3 h-3 fill-current" />
                   {step === 5 ? "Replay" : "Start"}
                </button>
             ) : (
                <button disabled className="flex items-center gap-2 px-4 py-1.5 bg-gray-100 text-gray-400 rounded-lg text-xs font-bold cursor-not-allowed">
                   <Loader2 className="w-3 h-3 animate-spin" />
                   Running...
                </button>
             )}
          </div>
          <div className="text-[10px] text-gray-500 text-right max-w-[65%] leading-tight">
             {scenario === 'error' ? (
                 <span>
                     <strong className="text-red-600">Error Propagation:</strong> Ambiguous entity (Apple Inc vs Movie) led to wrong subgraph. Model forced "Director" to "CEO". Result is <strong className="text-red-600">Wrong</strong>.
                 </span>
             ) : (
                 <span>
                    <strong className="text-emerald-600">Ideal Path:</strong> Correct entity retrieved. Subgraph contains the answer. Model maps relation correctly.
                 </span>
             )}
          </div>
       </div>
    </div>
  );
};

// Simplified Diagram for High-Level Concept Slide (Slide 4)
export const ChatKBQADiagram = () => {
    return (
        <div className="w-full bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center gap-8 h-full">
            <h3 className="text-lg font-bold text-gray-800">Paradigm Shift: Inverting the Flow</h3>
            
            <div className="grid grid-cols-2 gap-8 w-full max-w-xl">
                {/* Old Way */}
                <div className="flex flex-col items-center gap-4 opacity-50 grayscale transition-all hover:grayscale-0 hover:opacity-100">
                    <div className="bg-gray-200 text-gray-600 px-4 py-2 rounded-lg font-bold text-sm mb-2 w-full text-center">Traditional</div>
                    <div className="flex flex-col items-center gap-2 w-full">
                        <div className="w-full p-4 border border-gray-300 rounded-xl bg-white text-center shadow-sm">
                            <Search className="w-6 h-6 mx-auto mb-2 text-gray-500"/>
                            <span className="text-xs font-bold text-gray-700">Retrieve (Search)</span>
                            <p className="text-[10px] text-gray-400 mt-1">First step</p>
                        </div>
                        <ArrowRight className="text-gray-400 rotate-90" />
                        <div className="w-full p-4 border border-gray-300 rounded-xl bg-white text-center shadow-sm">
                            <Brain className="w-6 h-6 mx-auto mb-2 text-gray-500"/>
                            <span className="text-xs font-bold text-gray-700">Generate (Reason)</span>
                            <p className="text-[10px] text-gray-400 mt-1">Second step</p>
                        </div>
                    </div>
                </div>

                {/* New Way */}
                <div className="flex flex-col items-center gap-4">
                    <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-bold text-sm mb-2 w-full text-center shadow-sm border border-blue-200">ChatKBQA</div>
                    <div className="flex flex-col items-center gap-2 w-full">
                        <div className="w-full p-4 border-2 border-blue-500 rounded-xl bg-blue-50 text-center shadow-lg relative">
                            <div className="absolute -right-2 -top-2 bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">Step 1</div>
                            <Brain className="w-6 h-6 mx-auto mb-2 text-blue-600"/>
                            <span className="text-xs font-bold text-blue-900">Generate Skeleton</span>
                            <p className="text-[10px] text-blue-600 mt-1">Use LLM Logic First</p>
                        </div>
                        <ArrowRight className="text-blue-400 rotate-90" />
                        <div className="w-full p-4 border-2 border-orange-400 rounded-xl bg-orange-50 text-center shadow-lg relative">
                             <div className="absolute -right-2 -top-2 bg-orange-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">Step 2</div>
                            <Search className="w-6 h-6 mx-auto mb-2 text-orange-600"/>
                            <span className="text-xs font-bold text-orange-900">Retrieve Entities</span>
                            <p className="text-[10px] text-orange-600 mt-1">Fill in the blanks</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <p className="text-center text-sm text-gray-500 mt-4 max-w-sm">
                ChatKBQA prioritizes <strong className="text-blue-600">semantic reasoning</strong> over raw retrieval, preventing early errors from propagating.
            </p>
        </div>
    );
};

// Detailed, Step-by-Step Interactive Diagram for Deep Dive (Slide 5)
export const ChatKBQADetailedDiagram = () => {
    const [step, setStep] = useState(0); // 0: Idle, 1: Generate, 2: Entity Retrieval, 3: Candidate Gen, 4: Execute
    const [executingIdx, setExecutingIdx] = useState<number | null>(null);

    // Automation Logic
    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        if (step === 1) timer = setTimeout(() => setStep(2), 2500); // Wait for Gen
        if (step === 2) timer = setTimeout(() => setStep(3), 2500); // Wait for Retrieval
        if (step === 3) timer = setTimeout(() => setStep(4), 2500); // Wait for Candidate Gen
        if (step === 4) {
            // Simulate execution loop
            setExecutingIdx(0);
            timer = setTimeout(() => setExecutingIdx(1), 2000); // Try 2nd candidate after 2s
        }
        return () => clearTimeout(timer);
    }, [step]);

    const run = () => {
        setStep(1);
        setExecutingIdx(null);
    };

    return (
        <div className="w-full bg-white border border-slate-200 rounded-xl relative flex flex-col h-full overflow-hidden shadow-sm">
             <div className="bg-slate-50 border-b border-slate-100 p-3 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-slate-500" />
                    <span className="text-xs font-bold text-slate-700">ChatKBQA Execution Engine</span>
                </div>
                <div className="flex gap-1">
                    {[1, 2, 3, 4].map(s => (
                        <div key={s} className={`h-1.5 w-8 rounded-full transition-colors ${step >= s ? 'bg-blue-500' : 'bg-slate-200'}`}></div>
                    ))}
                </div>
             </div>

             <div className="p-4 flex flex-col gap-4 flex-grow overflow-y-auto">
                
                {/* STEP 1: GENERATION */}
                <div className={`transition-opacity duration-500 ${step >= 1 ? 'opacity-100' : 'opacity-30 blur-[1px]'}`}>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-xs font-bold">1</div>
                        <span className="text-xs font-bold text-purple-900">LLM Generation (Instruction Tuned)</span>
                    </div>
                    <div className="bg-slate-900 rounded-lg p-3 font-mono text-[10px] text-green-400 relative">
                        <div className="absolute top-2 right-2 text-slate-500 text-[9px]">S-Expression</div>
                        <p className="mb-2 text-slate-400"># Input: "What is the most predominant religion in the country <span className="text-white bg-blue-600 px-1 rounded">Benjamin Netanyahu</span> holds a governmental position?"</p>
                        <p className="pl-2 border-l-2 border-green-600">
                            (JOIN (R religion) ... (JOIN governing_officials <span className="bg-yellow-500/20 text-yellow-300 font-bold px-1 rounded border border-yellow-500/50">[Benjamin Netanyahu]</span>))
                        </p>
                    </div>
                </div>

                <div className="flex gap-4">
                     {/* STEP 2: ENTITY RETRIEVAL */}
                     <div className={`flex-1 transition-all duration-500 ${step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-xs font-bold">2</div>
                            <span className="text-xs font-bold text-orange-900">Entity Retrieval</span>
                        </div>
                        <div className="border border-orange-200 bg-orange-50 rounded-lg p-2">
                            <p className="text-[10px] text-orange-800 mb-2">Query: <span className="font-bold">"Benjamin Netanyahu"</span></p>
                            <div className="space-y-1">
                                <div className="flex justify-between items-center bg-white p-1.5 rounded border border-orange-100 shadow-sm">
                                    <span className="text-[10px] font-mono font-bold text-slate-700">m.0fm2h</span>
                                    <div className="flex flex-col items-end">
                                        <span className="text-[9px] text-slate-500">Benjamin Netanyahu</span>
                                        <span className="text-[9px] text-green-600 font-bold">Score: 0.98</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center bg-white/50 p-1.5 rounded border border-orange-100 dashed">
                                    <span className="text-[10px] font-mono text-slate-500">m.xyzw1</span>
                                    <div className="flex flex-col items-end">
                                        <span className="text-[9px] text-slate-400">Ben (Net) Inc.</span>
                                        <span className="text-[9px] text-slate-400">Score: 0.45</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                     </div>

                     {/* STEP 3: CANDIDATE REPLACEMENT */}
                     <div className={`flex-1 transition-all duration-500 delay-100 ${step >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold">3</div>
                            <span className="text-xs font-bold text-blue-900">Candidate Generation</span>
                        </div>
                        <div className="border border-blue-200 bg-blue-50 rounded-lg p-2 space-y-2">
                             <div className={`p-1.5 rounded border transition-colors ${executingIdx === 0 ? 'bg-blue-100 border-blue-400 ring-1 ring-blue-400' : 'bg-white border-blue-100'}`}>
                                 <span className="text-[9px] font-bold text-slate-400 block mb-0.5">Candidate LF #1</span>
                                 <code className="text-[9px] text-slate-700 block truncate">...JOIN governing_officials <span className="font-bold text-blue-700">m.xyzw1</span>...</code>
                             </div>
                             <div className={`p-1.5 rounded border transition-colors ${executingIdx === 1 ? 'bg-green-100 border-green-400 ring-1 ring-green-400' : 'bg-white border-blue-100'}`}>
                                 <span className="text-[9px] font-bold text-slate-400 block mb-0.5">Candidate LF #2</span>
                                 <code className="text-[9px] text-slate-700 block truncate">...JOIN governing_officials <span className="font-bold text-green-700">m.0fm2h</span>...</code>
                             </div>
                        </div>
                     </div>
                </div>

                {/* STEP 4: EXECUTION */}
                <div className={`mt-auto transition-all duration-500 border-t border-slate-100 pt-3 ${step >= 4 ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="flex items-center gap-2 mb-2">
                         <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xs font-bold">4</div>
                        <span className="text-xs font-bold text-emerald-900">Execution & SPARQL</span>
                    </div>
                    
                    <div className="flex gap-4 items-center">
                        <div className="flex-1 bg-slate-800 rounded p-2 font-mono text-[9px] text-slate-300">
                             {executingIdx === 0 && (
                                 <div className="animate-pulse">
                                     <span className="text-blue-400">EXECUTE LF #1...</span><br/>
                                     PREFIX ns: &lt;http://rdf.freebase.com/ns/&gt;<br/>
                                     SELECT DISTINCT ?x WHERE {'{'}<br/>
                                     ... ns:m.xyzw1 ...<br/>
                                     {'}'}<br/>
                                     <span className="text-red-400">ERROR: Returns Empty</span>
                                 </div>
                             )}
                             {executingIdx === 1 && (
                                 <div className="animate-in fade-in">
                                     <span className="text-green-400">EXECUTE LF #2...</span><br/>
                                     PREFIX ns: &lt;http://rdf.freebase.com/ns/&gt;<br/>
                                     SELECT DISTINCT ?x WHERE {'{'}<br/>
                                     ... ns:m.0fm2h ...<br/>
                                     {'}'}<br/>
                                     <span className="text-green-400">SUCCESS: Returns 1 Result</span>
                                 </div>
                             )}
                        </div>
                        
                        {executingIdx === 1 && (
                            <div className="w-24 h-24 rounded-full bg-emerald-500 text-white flex flex-col items-center justify-center shadow-lg animate-in zoom-in spin-in-3">
                                <span className="text-2xl">✡️</span>
                                <span className="text-[10px] font-bold mt-1">Judaism</span>
                            </div>
                        )}
                    </div>
                </div>

             </div>

             <div className="p-3 bg-slate-50 border-t border-slate-200 flex justify-end">
                <button 
                    onClick={run}
                    className="flex items-center gap-2 px-4 py-1.5 bg-slate-900 text-white hover:bg-slate-700 rounded-lg text-xs font-bold transition-colors"
                >
                    <PlayCircle className="w-3 h-3" />
                    {step === 0 ? "Run Demonstration" : "Restart"}
                </button>
             </div>
        </div>
    );
};

export const VacuumGenerationDiagram = () => {
    return (
        <div className="w-full bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col h-full relative overflow-hidden">
             <div className="text-center mb-6">
                 <h4 className="text-lg font-bold text-slate-800">Example: Structural Hallucination</h4>
                 <p className="text-sm text-slate-500 mt-1">Question: "Who is the CEO of the company that created the iPhone?"</p>
             </div>

             <div className="flex-1 grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-4 items-center">
                 
                 {/* Left: LLM Hallucination */}
                 <div className="flex flex-col items-center h-full">
                     <div className="bg-white border-2 border-dashed border-purple-300 rounded-2xl p-6 w-full max-w-[280px] h-full flex flex-col relative shadow-sm hover:shadow-md transition-shadow">
                         <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide flex items-center gap-1 whitespace-nowrap border border-purple-200">
                             <Brain className="w-3 h-3" />
                             LLM's "Common Sense" Logic
                         </div>
                         
                         <div className="flex-1 flex flex-col items-center justify-center gap-6 mt-4">
                             {/* Node 1 */}
                             <div className="w-full bg-slate-100 border border-slate-300 p-2 rounded-lg text-center">
                                 <span className="text-xs font-bold text-slate-700 block">iPhone</span>
                                 <span className="text-[9px] text-slate-400 font-mono">Entity</span>
                             </div>

                             {/* Edge 1 (Bad) */}
                             <div className="relative flex flex-col items-center w-full">
                                 <div className="h-8 w-0.5 bg-red-300"></div>
                                 <ArrowRight className="w-4 h-4 text-red-300 rotate-90 -mt-1" />
                                 <span className="absolute left-[55%] top-1/2 -translate-y-1/2 text-[10px] font-mono font-bold text-red-500 bg-red-50 px-1 rounded border border-red-100">
                                     created_by?
                                 </span>
                             </div>

                             {/* Node 2 */}
                             <div className="w-full bg-slate-100 border border-slate-300 p-2 rounded-lg text-center">
                                 <span className="text-xs font-bold text-slate-700 block">Company</span>
                                 <span className="text-[9px] text-slate-400 font-mono">Type</span>
                             </div>

                             {/* Edge 2 (Bad) */}
                             <div className="relative flex flex-col items-center w-full">
                                 <div className="h-8 w-0.5 bg-red-300"></div>
                                 <ArrowRight className="w-4 h-4 text-red-300 rotate-90 -mt-1" />
                                 <span className="absolute left-[55%] top-1/2 -translate-y-1/2 text-[10px] font-mono font-bold text-red-500 bg-red-50 px-1 rounded border border-red-100">
                                     ceo?
                                 </span>
                             </div>

                             {/* Node 3 */}
                             <div className="w-full bg-slate-100 border border-slate-300 p-2 rounded-lg text-center opacity-50">
                                 <span className="text-xs font-bold text-slate-700 block">Person</span>
                                 <span className="text-[9px] text-slate-400 font-mono">Target Type</span>
                             </div>
                         </div>

                         <div className="mt-4 text-[10px] text-center text-red-600 bg-red-50 p-2 rounded border border-red-100">
                             Failed: Relations don't exist in DB
                         </div>
                     </div>
                 </div>

                 {/* Middle: Divider */}
                 <div className="flex flex-col items-center justify-center text-slate-400 gap-2">
                     <Unplug className="w-8 h-8 text-orange-500" />
                     <div className="h-full w-px bg-slate-200 hidden md:block"></div>
                 </div>

                 {/* Right: Actual KG */}
                 <div className="flex flex-col items-center h-full">
                     <div className="bg-white border-2 border-solid border-emerald-200 rounded-2xl p-6 w-full max-w-[280px] h-full flex flex-col relative shadow-sm hover:shadow-md transition-shadow">
                         <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide flex items-center gap-1 whitespace-nowrap border border-emerald-200">
                             <Database className="w-3 h-3" />
                             Actual KG Topology
                         </div>
                         
                         <div className="flex-1 flex flex-col items-center justify-center gap-6 mt-4">
                             {/* Node 1 */}
                             <div className="w-full bg-blue-50 border border-blue-200 p-2 rounded-lg text-center shadow-sm">
                                 <span className="text-xs font-bold text-blue-900 block">iPhone</span>
                                 <span className="text-[9px] text-blue-500 font-mono">m.027...</span>
                             </div>

                             {/* Edge 1 (Good) */}
                             <div className="relative flex flex-col items-center w-full">
                                 <div className="h-8 w-0.5 bg-emerald-400"></div>
                                 <ArrowRight className="w-4 h-4 text-emerald-400 rotate-90 -mt-1" />
                                 <span className="absolute right-[55%] top-1/2 -translate-y-1/2 text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1 rounded border border-emerald-100">
                                     manufacturer
                                 </span>
                             </div>

                             {/* Node 2 */}
                             <div className="w-full bg-blue-50 border border-blue-200 p-2 rounded-lg text-center shadow-sm">
                                 <span className="text-xs font-bold text-blue-900 block">Apple Inc.</span>
                                 <span className="text-[9px] text-blue-500 font-mono">m.0k8...</span>
                             </div>

                             {/* Edge 2 (Good) */}
                             <div className="relative flex flex-col items-center w-full">
                                 <div className="h-8 w-0.5 bg-emerald-400"></div>
                                 <ArrowRight className="w-4 h-4 text-emerald-400 rotate-90 -mt-1" />
                                 <span className="absolute right-[55%] top-1/2 -translate-y-1/2 text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1 rounded border border-emerald-100">
                                     key_person
                                 </span>
                             </div>

                             {/* Node 3 */}
                             <div className="w-full bg-blue-50 border border-blue-200 p-2 rounded-lg text-center shadow-sm">
                                 <span className="text-xs font-bold text-blue-900 block">Tim Cook</span>
                                 <span className="text-[9px] text-blue-500 font-mono">m.06n...</span>
                             </div>
                         </div>

                         <div className="mt-4 text-[10px] text-center text-emerald-700 bg-emerald-50 p-2 rounded border border-emerald-100">
                             Structure matches Database
                         </div>
                     </div>
                 </div>

             </div>
        </div>
    );
};

export const RGRDiagram = () => (
    <div className="w-full p-6 bg-slate-50 border border-slate-200 rounded-xl relative overflow-hidden flex flex-col justify-center h-full">
       <div className="absolute top-0 right-0 p-2 bg-indigo-100 text-indigo-800 text-xs font-bold rounded-bl-lg">RGR-KBQA Workflow</div>
       
       <div className="grid grid-cols-[1fr,auto,1fr,auto,1fr] gap-4 items-center">
            {/* Step 1: Retrieve 1 */}
            <div className="flex flex-col gap-2 group">
                <div className="p-4 bg-white border-2 border-orange-200 rounded-xl shadow-sm group-hover:border-orange-400 transition-colors flex flex-col items-center text-center">
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center mb-2">
                        <Share2 className="w-5 h-5 text-orange-600" />
                    </div>
                    <span className="text-sm font-bold text-gray-800">R1: Context Retrieval</span>
                    <span className="text-sm font-bold text-gray-800">R1: Context Retrieval</span>
                    <span className="text-[10px] text-gray-500 mt-1">Extract Optimal Relation Chains</span>
                </div>
                <div className="bg-orange-50 border border-orange-100 p-2 rounded text-[9px] text-orange-800 font-mono text-center">
                    Hint: "founders", "from_date"
                </div>
            </div>

            <ArrowRight className="text-gray-300 w-6 h-6" />

            {/* Step 2: Generate */}
            <div className="flex flex-col gap-2 group">
                <div className="p-4 bg-white border-2 border-purple-200 rounded-xl shadow-sm group-hover:border-purple-400 transition-colors flex flex-col items-center text-center">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mb-2">
                        <Brain className="w-5 h-5 text-purple-600" />
                    </div>
                    <span className="text-sm font-bold text-gray-800">G: Anchored Generation</span>
                    <span className="text-[10px] text-gray-500 mt-1">LLM generates Logical Form with hints</span>
                </div>
                <div className="bg-purple-50 border border-purple-100 p-2 rounded text-[9px] text-purple-800 font-mono text-center">
                    (JOIN (R founders) NYU)
                </div>
            </div>

            <ArrowRight className="text-gray-300 w-6 h-6" />

            {/* Step 3: Retrieve 2 */}
             <div className="flex flex-col gap-2 group">
                <div className="p-4 bg-white border-2 border-blue-200 rounded-xl shadow-sm group-hover:border-blue-400 transition-colors flex flex-col items-center text-center">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-2">
                        <FileSearch className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-sm font-bold text-gray-800">R2: Refinement</span>
                    <span className="text-[10px] text-gray-500 mt-1">Grounding Tokens to KG IDs</span>
                </div>
                <div className="bg-blue-50 border border-blue-100 p-2 rounded text-[9px] text-blue-800 font-mono text-center">
                    NYU -&gt; m.059dn
                </div>
            </div>
       </div>

       <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500 bg-white/50 p-2 rounded-lg border border-gray-100">
          <Anchor className="w-4 h-4 text-indigo-500" />
          <span><strong>Result:</strong> Generation is "Anchored" in facts, reducing hallucinations.</span>
       </div>
    </div>
);

export const CompKBQADiagram = () => (
  <div className="w-full p-6 bg-slate-50 border border-slate-200 rounded-xl relative overflow-hidden">
     <div className="absolute top-0 right-0 p-2 bg-purple-100 text-purple-800 text-xs font-bold rounded-bl-lg">CompKBQA (Decomposition)</div>
     
     <div className="flex flex-col gap-6 mt-2">
        <div className="flex items-center justify-center">
            <div className="px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-sm">Complex Question</div>
        </div>
        
        <div className="flex justify-center">
            <Split className="text-gray-400 w-6 h-6" />
        </div>

        <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center p-3 bg-white border border-purple-200 rounded-lg shadow-sm">
                <FileText className="w-5 h-5 text-purple-500 mb-2"/>
                <span className="text-xs font-bold">Skeleton</span>
                <span className="text-[10px] text-gray-500 text-center">Logic Structure</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-white border border-purple-200 rounded-lg shadow-sm">
                <Database className="w-5 h-5 text-purple-500 mb-2"/>
                <span className="text-xs font-bold">Entities</span>
                <span className="text-[10px] text-gray-500 text-center">Subject linking</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-white border border-purple-200 rounded-lg shadow-sm">
                <Share2 className="w-5 h-5 text-purple-500 mb-2"/>
                <span className="text-xs font-bold">Relations</span>
                <span className="text-[10px] text-gray-500 text-center">Predicate mapping</span>
            </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg mx-auto w-3/4">
            <Shield className="w-5 h-5 text-yellow-600 shrink-0" />
            <div className="flex-1">
                <p className="text-xs font-bold text-yellow-900">GRV Validation</p>
                <p className="text-[10px] text-yellow-700">Filter incompatible candidates based on KG topology</p>
            </div>
        </div>
     </div>
  </div>
);

export const GCRDiagram = () => (
  <div className="w-full p-6 bg-slate-50 border border-slate-200 rounded-xl relative overflow-hidden">
    <div className="absolute top-0 right-0 p-2 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-bl-lg">GCR (Graph-Constrained Reasoning)</div>
    
    <div className="flex gap-4 mt-2">
        {/* Left: KG Trie */}
        <div className="w-1/3 flex flex-col items-center justify-center p-4 bg-white border border-gray-200 rounded-xl shadow-inner">
            <Network className="w-8 h-8 text-emerald-600 mb-2" />
            <h4 className="text-sm font-bold text-gray-800">KG-Trie</h4>
            <p className="text-[10px] text-gray-500 text-center mt-1">Pre-computed prefix tree of all valid paths in KG</p>
            <div className="mt-2 text-[9px] font-mono bg-gray-50 p-1 w-full rounded text-center text-gray-400">
                Start -&gt; Person -&gt; BornIn -&gt; City
            </div>
        </div>

        {/* Center: Interaction */}
        <div className="w-1/3 flex flex-col items-center justify-center gap-2">
            <ArrowRight className="text-gray-300 rotate-90 md:rotate-0" />
            <div className="bg-emerald-600 text-white text-xs px-2 py-1 rounded">Constrains</div>
            <ArrowRight className="text-gray-300 rotate-90 md:rotate-0" />
        </div>

        {/* Right: LLM Decoding */}
        <div className="w-1/3 flex flex-col p-4 bg-white border border-emerald-200 rounded-xl shadow-lg">
            <div className="flex items-center gap-2 mb-3">
                <Brain className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-bold">LLM Decoder</span>
            </div>
            
            <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] bg-red-50 p-1 rounded opacity-50">
                    <span>Token A (Hallucination)</span>
                    <XCircle className="w-3 h-3 text-red-500" />
                </div>
                <div className="flex justify-between items-center text-[10px] bg-emerald-50 p-1 rounded border border-emerald-200">
                    <span>Token B (Valid in Trie)</span>
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                </div>
                <div className="flex justify-between items-center text-[10px] bg-red-50 p-1 rounded opacity-50">
                    <span>Token C (Invalid)</span>
                    <XCircle className="w-3 h-3 text-red-500" />
                </div>
            </div>
            <p className="mt-3 text-[10px] text-emerald-800 text-center font-bold">Zero Hallucination</p>
        </div>
    </div>
  </div>
);

export const GNNRAGConceptDiagram = () => {
    return (
        <div className="w-full h-full bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-center shadow-sm">
             {/* Process Flow */}
             <div className="flex flex-wrap md:flex-nowrap justify-between items-center gap-4">
                 {/* Step 1: Input */}
                 <div className="flex flex-col items-center gap-3">
                      <div className="w-20 h-20 border-2 border-slate-200 rounded-2xl flex items-center justify-center bg-slate-50 shadow-sm">
                          <Network className="w-10 h-10 text-slate-400" />
                      </div>
                      <span className="font-bold text-slate-700">输入</span>
                 </div>
                 
                 <ArrowRight className="text-slate-300 w-6 h-6 shrink-0" />

                 {/* Step 2: GNN */}
                 <div className="flex flex-col items-center gap-3">
                      <div className="w-24 h-24 border-2 border-slate-800 rounded-full flex items-center justify-center bg-white shadow-md relative">
                          <div className="absolute inset-2 border border-slate-200 rounded-full"></div>
                          <div className="flex flex-col items-center">
                              <Layers className="w-8 h-8 text-slate-800 mb-1" />
                              <span className="text-[10px] font-bold text-slate-500">GNN Layers</span>
                          </div>
                      </div>
                      <span className="font-bold text-slate-800">GNN 处理</span>
                 </div>

                 <ArrowRight className="text-slate-300 w-6 h-6 shrink-0" />

                 {/* Step 3: Candidate */}
                 <div className="flex flex-col items-center gap-3">
                      <div className="w-24 h-24 rounded-full flex items-center justify-center bg-blue-50 border-2 border-blue-200 relative shadow-inner">
                           {/* Simulated graph with highlighted nodes */}
                           <Share2 className="w-10 h-10 text-blue-300" />
                           <div className="absolute top-6 right-6 w-3 h-3 bg-blue-600 rounded-full shadow-lg shadow-blue-500/50"></div>
                           <div className="absolute bottom-6 left-8 w-3 h-3 bg-blue-600 rounded-full shadow-lg shadow-blue-500/50"></div>
                      </div>
                      <span className="font-bold text-blue-900">候选者识别</span>
                 </div>

                 <ArrowRight className="text-slate-300 w-6 h-6 shrink-0" />

                 {/* Step 4: Path */}
                 <div className="flex flex-col items-center gap-3">
                      <div className="w-24 h-24 rounded-full flex items-center justify-center bg-white border-2 border-indigo-200 shadow-sm relative">
                           <Waypoints className="w-10 h-10 text-indigo-200" />
                           {/* Path highlight */}
                           <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                               <path d="M 30 70 Q 50 30 70 50" fill="none" stroke="#4f46e5" strokeWidth="3" />
                               <circle cx="30" cy="70" r="3" fill="#4f46e5" />
                               <circle cx="70" cy="50" r="3" fill="#4f46e5" />
                           </svg>
                      </div>
                      <span className="font-bold text-indigo-900">路径提取</span>
                 </div>

                 <ArrowRight className="text-slate-300 w-6 h-6 shrink-0" />

                 {/* Step 5: Output */}
                 <div className="flex flex-col items-center gap-3">
                      <div className="w-20 h-20 border-2 border-emerald-200 rounded-2xl flex flex-col items-center justify-center bg-emerald-50 shadow-sm">
                           <Brain className="w-8 h-8 text-emerald-600 mb-1" />
                      </div>
                      <div className="text-center">
                          <span className="font-bold text-emerald-900 block">输出</span>
                          <span className="text-[10px] text-emerald-600 font-bold">(生成上下文)</span>
                      </div>
                 </div>
             </div>
        </div>
    );
};

export const GNNForwardProcessDiagram = () => {
    const [step, setStep] = useState(0); // 0:init, 1,2,3 layers
    const [isPlaying, setIsPlaying] = useState(true);

    useEffect(() => {
        if (!isPlaying) return;
        const timer = setTimeout(() => setStep(s => (s >= 3 ? 0 : s + 1)), 1500);
        return () => clearTimeout(timer);
    }, [step, isPlaying]);

    const probs = [
        { jamaica: 1.0, english: 0.0, jamEng: 0.0, french: 0.0 },
        { jamaica: 0.1, english: 0.4, jamEng: 0.35, french: 0.15 },
        { jamaica: 0.05, english: 0.45, jamEng: 0.40, french: 0.10 },
        { jamaica: 0.02, english: 0.50, jamEng: 0.40, french: 0.08 },
    ][step];

    const badge = (val: number) => (
        <div className={`w-12 h-12 rounded-full border flex items-center justify-center ${val > 0.3 ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200'}`}>
            <span className={`text-sm font-black ${val > 0.3 ? 'text-emerald-700' : 'text-slate-600'}`}>{val.toFixed(2)}</span>
        </div>
    );

    return (
        <div className="w-full h-full bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-center shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <div className="text-xs text-gray-500">Layer {step} / 3</div>
                <div className="flex items-center gap-2">
                    <button onClick={() => setStep(s => Math.max(0, s - 1))} className="p-2 hover:bg-gray-100 rounded-full"><ChevronLeft className="w-4 h-4 text-gray-700"/></button>
                    <button onClick={() => setIsPlaying(p => !p)} className="px-3 py-1 bg-slate-800 text-white rounded-lg text-xs font-bold hover:bg-slate-700 flex items-center gap-1">
                        {isPlaying ? <PauseCircle className="w-4 h-4"/> : <PlayCircle className="w-4 h-4"/>}
                        {isPlaying ? 'Pause' : 'Play'}
                    </button>
                    <button onClick={() => setStep(s => Math.min(3, s + 1))} className="p-2 hover:bg-gray-100 rounded-full"><ChevronRight className="w-4 h-4 text-gray-700"/></button>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* 识别关键实体 */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col items-center gap-4">
                    <div className={`w-24 h-24 rounded-full border-2 border-blue-200 bg-white flex items-center justify-center shadow-sm ${step > 0 ? 'animate-pulse' : ''}`}>
                        <Layers className="w-10 h-10 text-blue-600" />
                    </div>
                    <div className="text-center">
                        <h4 className="font-bold text-slate-900">识别关键实体</h4>
                        <p className="text-xs text-slate-500">根据语义与关系打分</p>
                    </div>
                    <div className="mt-2 w-full bg-white rounded-xl border border-slate-200 p-3">
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col items-center">
                                <div className={`w-12 h-12 rounded-full ${step===0 ? 'bg-indigo-100 border border-indigo-300' : 'bg-gray-50 border border-gray-200'} flex items-center justify-center`}>
                                    <MapPin className={`${step===0 ? 'text-indigo-700' : 'text-gray-400'} w-5 h-5`} />
                                </div>
                                <span className={`text-[10px] font-mono mt-1 ${step===0 ? 'text-indigo-700' : 'text-gray-500'}`}>Jamaica</span>
                            </div>
                            <ArrowRight className="w-5 h-5 text-slate-300" />
                            <div className="flex flex-col items-center">
                                {badge(probs.english)}
                                <span className="text-[10px] font-mono text-emerald-700 mt-1">English</span>
                            </div>
                            <div className="flex flex-col items-center">
                                {badge(probs.jamEng)}
                                <span className="text-[10px] font-mono text-emerald-700 mt-1">Jamaican English</span>
                            </div>
                            <div className="flex flex-col items-center">
                                {badge(probs.french)}
                                <span className="text-[10px] font-mono text-slate-600 mt-1">French</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 最短路径检索 */}
                <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-200 flex flex-col items-center gap-4">
                    <div className="w-24 h-24 rounded-full border-2 border-indigo-300 bg-white flex items-center justify-center shadow-sm relative">
                        <Waypoints className="w-10 h-10 text-indigo-600" />
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                            <path d="M 30 70 Q 50 30 70 50" fill="none" stroke="#4f46e5" strokeWidth="3" />
                            <circle cx="30" cy="70" r="3" fill="#4f46e5" />
                            <circle cx="70" cy="50" r="3" fill="#4f46e5" />
                        </svg>
                    </div>
                    <div className="text-center">
                        <h4 className="font-bold text-indigo-900">最短路径检索</h4>
                        <p className="text-xs text-indigo-600">从问题实体到关键实体</p>
                    </div>
                    <div className="mt-2 w-full bg-white rounded-xl border border-indigo-200 p-3">
                        <p className="text-[11px] font-mono text-indigo-900 text-center">Jamaica -&gt; language_spoken -&gt; English</p>
                    </div>
                </div>

                {/* 路径作为 LLM 上下文 */}
                <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 flex flex-col items-center gap-4">
                    <div className="w-24 h-24 rounded-2xl border-2 border-emerald-300 bg-emerald-50 flex items-center justify-center shadow-sm">
                        <Brain className="w-10 h-10 text-emerald-600" />
                    </div>
                    <div className="text-center">
                        <h4 className="font-bold text-emerald-900">上下文输入 LLM</h4>
                        <p className="text-xs text-emerald-700">用路径提示回答</p>
                    </div>
                    <div className="mt-2 w-full bg-white rounded-xl border border-emerald-200 p-3">
                        <div className="text-[10px] text-slate-500">Context</div>
                        <p className="text-[11px] font-mono text-emerald-900">Path: Jamaica -&gt; language_spoken -&gt; English</p>
                        <div className="mt-2 text-[10px] text-slate-500">Answer</div>
                        <p className="text-sm font-bold text-emerald-700 text-center">English</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const GCRDecodingDiagram = () => {
    const [step, setStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(1500);

    const retrievedPaths = [
        "Justin Bieber → people.person.parents → Jeremy Bieber → people.person.children → Jaxon Bieber",
        "Justin Bieber → people.person.parents → Jeremy Bieber → people.person.children → Jazmyn Bieber",
        "Justin Bieber → people.person.sibling_s → people.sibling_relationship.sibling → Jaxon Bieber",
        "Justin Bieber → people.person.parents → Pattie Mallette → people.person.children → Jaxon Bieber"
    ];

    const decodingSteps = [
        { tokens: [], validNextTokens: ['<PATH>'], attemptToken: '<PATH>', isValid: true, desc: '开始 graph-constrained 解码，生成 PATH 开始标记', llmProb: 0.95 },
        { tokens: ['<PATH>'], validNextTokens: ['Justin'], attemptToken: 'Justin', isValid: true, desc: 'LLM 预测 "Justin"，Trie 验证通过', llmProb: 0.92 },
        { tokens: ['<PATH>', 'Justin'], validNextTokens: ['Bieber'], attemptToken: 'Bieber', isValid: true, desc: '继续生成姓氏 "Bieber"', llmProb: 0.98 },
        { tokens: ['<PATH>', 'Justin', 'Bieber'], validNextTokens: ['→'], attemptToken: '→', isValid: true, desc: '生成路径连接符', llmProb: 0.99 },
        { tokens: ['<PATH>', 'Justin', 'Bieber', '→'], validNextTokens: ['people.person.parents', 'people.person.sibling_s'], attemptToken: 'people.person.parents', isValid: true, desc: '预测关系 people.person.parents，在 Trie 中存在', llmProb: 0.87 },
        { tokens: ['<PATH>', 'Justin', 'Bieber', '→', 'people.person.parents'], validNextTokens: ['→'], attemptToken: '→', isValid: true, desc: '继续连接符', llmProb: 0.99 },
        { tokens: ['<PATH>', 'Justin', 'Bieber', '→', 'people.person.parents', '→'], validNextTokens: ['Jeremy', 'Pattie'], attemptToken: 'Jeremy', isValid: true, desc: '预测实体 Jeremy，验证通过', llmProb: 0.85 },
        { tokens: ['<PATH>', 'Justin', 'Bieber', '→', 'people.person.parents', '→', 'Jeremy'], validNextTokens: ['Bieber'], attemptToken: 'Bieber', isValid: true, desc: '完成全名', llmProb: 0.96 },
        { tokens: ['<PATH>', 'Justin', 'Bieber', '→', 'people.person.parents', '→', 'Jeremy', 'Bieber'], validNextTokens: ['→'], attemptToken: '→', isValid: true, desc: '继续路径', llmProb: 0.98 },
        { tokens: ['<PATH>', 'Justin', 'Bieber', '→', 'people.person.parents', '→', 'Jeremy', 'Bieber', '→'], validNextTokens: ['people.person.children'], attemptToken: 'people.person.children', isValid: true, desc: '预测关系 children，验证通过', llmProb: 0.91 },
        { tokens: ['<PATH>', 'Justin', 'Bieber', '→', 'people.person.parents', '→', 'Jeremy', 'Bieber', '→', 'people.person.children'], validNextTokens: ['→'], attemptToken: '→', isValid: true, desc: '继续连接符', llmProb: 0.99 },
        { tokens: ['<PATH>', 'Justin', 'Bieber', '→', 'people.person.parents', '→', 'Jeremy', 'Bieber', '→', 'people.person.children', '→'], validNextTokens: ['Jaxon', 'Jazmyn'], attemptToken: 'Jaxon', isValid: true, desc: '预测答案实体 Jaxon，验证通过', llmProb: 0.88 },
        { tokens: ['<PATH>', 'Justin', 'Bieber', '→', 'people.person.parents', '→', 'Jeremy', 'Bieber', '→', 'people.person.children', '→', 'Jaxon'], validNextTokens: ['Bieber'], attemptToken: 'Bieber', isValid: true, desc: '完成实体名称', llmProb: 0.97 },
        { tokens: ['<PATH>', 'Justin', 'Bieber', '→', 'people.person.parents', '→', 'Jeremy', 'Bieber', '→', 'people.person.children', '→', 'Jaxon', 'Bieber'], validNextTokens: ['</PATH>'], attemptToken: '</PATH>', isValid: true, desc: '生成 PATH 结束标记，路径完成', llmProb: 0.99 }
    ];

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout> | undefined;
        if (isPlaying && step < decodingSteps.length - 1) {
            timer = setTimeout(() => setStep(s => s + 1), speed);
        } else if (step >= decodingSteps.length - 1) {
            setIsPlaying(false);
        }
        return () => timer && clearTimeout(timer);
    }, [isPlaying, step, speed]);

    const reset = () => { setStep(0); setIsPlaying(false); };
    const togglePlay = () => { if (step >= decodingSteps.length - 1) reset(); setIsPlaying(p => !p); };
    const currentStep = decodingSteps[step];

    return (
        <div className="w-full h-full bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6 overflow-auto rounded-2xl border border-indigo-100">
            <div className="grid md:grid-cols-2 gap-6">
                {/* 左：KG检索与Trie */}
                <div className="space-y-4">
                    <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                        <h4 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2"><Database className="w-5 h-5 text-green-600"/>步骤1: BFS检索KG路径</h4>
                        <div className="space-y-2 text-xs font-mono">
                            {retrievedPaths.map((p, i) => (
                                <div key={i} className="bg-green-50 p-2 rounded border-l-4 border-green-500">{p}</div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                        <h4 className="text-lg font-bold text-gray-800 mb-2">步骤2: Tokenize & 构建Trie</h4>
                        <div className="bg-gray-50 p-3 rounded text-xs font-mono text-gray-700 whitespace-pre-line">
                            {"Wz = BFS(G, Eq, L)\nTz = Tokenizer(Wz)\nCG = Trie(Tz)"}
                        </div>
                        <p className="text-xs text-gray-600 mt-2">将检索到的路径 tokenize 后存入 Trie，作为解码约束</p>
                    </div>
                </div>

                {/* 右：解码状态 */}
                <div className="space-y-4">
                    <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                        <h4 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2"><Zap className="w-5 h-5 text-yellow-600"/>步骤3: Graph-Constrained Decoding</h4>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-blue-50 rounded-lg p-3">
                                <div className="text-xs text-gray-600 mb-1">当前步骤</div>
                                <div className="text-xl font-black text-blue-600">{step + 1} / {decodingSteps.length}</div>
                            </div>
                            <div className="bg-purple-50 rounded-lg p-3">
                                <div className="text-xs text-gray-600 mb-1">尝试生成的 Token</div>
                                <div className="text-base font-mono font-bold text-purple-700">{currentStep.attemptToken}</div>
                                <div className="text-[10px] text-gray-500 mt-1">LLM 概率: {(currentStep.llmProb * 100).toFixed(1)}%</div>
                            </div>
                            <div className={`rounded-lg p-3 ${currentStep.isValid ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500'}`}>
                                <div className="text-xs text-gray-600 mb-1">Trie约束验证</div>
                                <div className={`text-lg font-bold ${currentStep.isValid ? 'text-green-700' : 'text-red-700'}`}>{currentStep.isValid ? '✓ 通过 (存在于KG)' : '✗ 拒绝 (不在KG中)'}</div>
                            </div>
                            <div className="bg-yellow-50 rounded-lg p-3">
                                <div className="text-xs text-gray-600 mb-1">有效的下一个 tokens</div>
                                <div className="flex flex-wrap gap-1">
                                    {currentStep.validNextTokens.map((t, i) => (
                                        <span key={i} className="px-2 py-1 bg-yellow-200 rounded text-[10px] font-mono">{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="mt-3 text-xs text-gray-700">{currentStep.desc}</div>
                    </div>

                    {/* 已生成路径 */}
                    <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                        <h4 className="text-lg font-bold text-gray-800 mb-2">已生成的路径</h4>
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 overflow-x-auto">
                            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                                {currentStep.tokens.length === 0 ? (
                                    <span className="text-gray-400 italic">等待开始生成...</span>
                                ) : (
                                    currentStep.tokens.map((token, idx) => (
                                        <span key={idx} className={`px-2 py-1.5 rounded transition-all duration-300 ${
                                            idx === currentStep.tokens.length - 1 ? 'bg-blue-600 text-white font-bold scale-110 shadow-lg' :
                                            token === '→' ? 'text-gray-400 text-xl' :
                                            token.startsWith('people.') ? 'bg-green-200 text-green-800' :
                                            token.startsWith('<') ? 'bg-purple-200 text-purple-800 font-bold' : 'bg-orange-200 text-orange-800'
                                        }`}>{token}</span>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* 控制面板 */}
                        <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
                            <div className="flex items-center gap-2">
                                <button onClick={togglePlay} className="flex items-center gap-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-sm">
                                    {isPlaying ? <PauseCircle className="w-4 h-4"/> : <PlayCircle className="w-4 h-4"/>}
                                    {isPlaying ? '暂停' : '播放'}
                                </button>
                                <button onClick={reset} className="flex items-center gap-1 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-xs font-bold shadow-sm">
                                    <RefreshCw className="w-4 h-4"/> 重置
                                </button>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-700 font-bold">速度:</span>
                                <select value={speed} onChange={e => setSpeed(Number(e.target.value))} className="px-3 py-1 border border-gray-300 rounded text-xs">
                                    <option value={2500}>慢速</option>
                                    <option value={1500}>中速</option>
                                    <option value={800}>快速</option>
                                </select>
                            </div>
                        </div>
                        <div className="mt-2">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300" style={{ width: `${((step + 1) / decodingSteps.length) * 100}%` }} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            
        </div>
    );
};
export const CompKBQAMethodologyDiagram = () => {
    const [activeTab, setActiveTab] = useState<'pipeline' | 'r3'>('pipeline');
    const [step, setStep] = useState(1); // 0: Base, 1: Skeleton, 2: TE, 3: Relation, 4: Final
    const [isPlaying, setIsPlaying] = useState(false);

    // Manual or Auto Control Logic
    useEffect(() => {
        if (activeTab === 'r3' || !isPlaying) return;

        const timer = setTimeout(() => {
             setStep(s => (s >= 4 ? 1 : s + 1));
        }, 3000);
        return () => clearTimeout(timer);
    }, [step, isPlaying, activeTab]);

    const pipelineStages = [
        {
            id: 'base',
            title: 'Base Model',
            short: 'M_base',
            color: 'gray',
            input: 'Training Data (General)',
            modelDesc: 'Standard Pre-trained LLM',
            output: 'General Text',
            icon: Brain
        },
        {
            id: 'skel',
            title: '1. Skeleton Gen',
            short: 'M_skel',
            color: 'blue',
            input: 'Question: "What did Nicolas Cage name his son?"',
            modelDesc: 'Learn Structural Template',
            output: '(AND (JOIN (R [REL]) [ENT]) (JOIN [REL] [ENT]))',
            icon: FileText
        },
        {
            id: 'te',
            title: '2. Topic Entity',
            short: 'M_te',
            color: 'purple',
            input: 'Question: "What did Nicolas Cage name his son?"',
            modelDesc: 'Extract Explicit & Latent Entities',
            output: 'Entities: [Nicolas Cage], [Male]',
            icon: Database
        },
        {
            id: 'rg',
            title: '3. Relation Gen',
            short: 'M_rg',
            color: 'orange',
            input: 'Question: "What did Nicolas Cage name his son?"\nCandidates: people.person.children, people.person.parents, people.person.gender, ...',
            modelDesc: 'Select Context-Relevant Relations',
            output: 'Relations: people.person.children, people.person.gender',
            icon: Share2
        },
        {
            id: 'lf',
            title: '4. Final Logic',
            short: 'M_lf',
            color: 'emerald',
            input: 'Question: "What did Nicolas Cage name his son?"\nEntities: [Nicolas Cage], [Male]\nRelations: people.person.children, people.person.gender',
            modelDesc: 'Generate Complete Logical Form',
            output: '(AND (JOIN (R people.person.children) [Nicolas Cage]) (JOIN people.person.gender [Male]))',
            icon: CheckCircle
        }
    ];

    const currentStage = pipelineStages[step];

    return (
        <div className="w-full bg-slate-50 border border-slate-200 rounded-xl flex flex-col h-[520px] overflow-hidden shadow-sm">
            {/* Tabs */}
            <div className="flex border-b border-slate-200 bg-white">
                <button 
                    onClick={() => setActiveTab('pipeline')}
                    className={`flex-1 py-3 text-sm font-bold transition-colors border-b-2 ${activeTab === 'pipeline' ? 'border-indigo-600 text-indigo-700 bg-indigo-50' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
                >
                    Progressive Fine-Tuning Pipeline
                </button>
                <button 
                     onClick={() => setActiveTab('r3')}
                     className={`flex-1 py-3 text-sm font-bold transition-colors border-b-2 ${activeTab === 'r3' ? 'border-emerald-600 text-emerald-700 bg-emerald-50' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
                >
                    R3 Retriever Training
                </button>
            </div>

            <div className="flex-1 relative p-6 bg-slate-50/50">
                {activeTab === 'pipeline' ? (
                     // PIPELINE VIEW
                     <div className="w-full h-full flex flex-col">
                         
                         {/* Stepper Navigation */}
                         <div className="flex justify-between mb-8 px-4 relative">
                             {/* Connecting Line */}
                             <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
                             
                             {pipelineStages.slice(1).map((stage, idx) => {
                                 const stageIndex = idx + 1;
                                 const isActive = step === stageIndex;
                                 const isCompleted = step > stageIndex;
                                 
                                 return (
                                     <button 
                                        key={stage.id}
                                        onClick={() => { setStep(stageIndex); setIsPlaying(false); }}
                                        className={`flex flex-col items-center gap-2 group transition-all duration-300 ${isActive ? 'scale-110' : 'scale-100'}`}
                                     >
                                         <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 shadow-sm transition-colors duration-300 ${
                                             isActive ? `bg-${stage.color}-600 border-${stage.color}-600 text-white` :
                                             isCompleted ? `bg-${stage.color}-100 border-${stage.color}-400 text-${stage.color}-600` :
                                             'bg-white border-gray-300 text-gray-400'
                                         }`}>
                                             {isCompleted ? <CheckCircle className="w-5 h-5" /> : <span className="text-xs font-bold">{stageIndex}</span>}
                                         </div>
                                         <span className={`text-[10px] font-bold uppercase transition-colors ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>
                                             {stage.title}
                                         </span>
                                     </button>
                                 )
                             })}
                         </div>

                         {/* Main Stage Content */}
                         <div className="flex-1 grid grid-cols-[1fr,auto,1fr] gap-4 items-center animate-in fade-in duration-500 key={step}">
                             
                             {/* Input Card */}
                             <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm h-full flex flex-col">
                                 <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
                                     <Terminal className="w-4 h-4 text-gray-400" />
                                     <span className="text-xs font-bold text-gray-500 uppercase">Input Context</span>
                                 </div>
                                 <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-lg p-3 overflow-y-auto">
                                     <p className="font-mono text-[10px] text-center text-gray-700 whitespace-pre-wrap leading-relaxed w-full">
                                         {currentStage.input}
                                     </p>
                                 </div>
                             </div>

                             {/* Processing Center */}
                             <div className="flex flex-col items-center gap-2">
                                 <div className="relative">
                                     {/* Arrow In */}
                                     <ArrowRight className={`w-6 h-6 absolute -left-8 top-1/2 -translate-y-1/2 text-${currentStage.color}-300`} />
                                     
                                     {/* Model Icon */}
                                     <div className={`w-24 h-24 rounded-2xl flex flex-col items-center justify-center shadow-lg border-2 transition-all duration-500 bg-${currentStage.color}-50 border-${currentStage.color}-500 text-${currentStage.color}-700`}>
                                          <currentStage.icon className="w-8 h-8 mb-2" />
                                          <span className="text-sm font-black tracking-tighter">{currentStage.short}</span>
                                     </div>

                                      {/* Arrow Out */}
                                     <ArrowRight className={`w-6 h-6 absolute -right-8 top-1/2 -translate-y-1/2 text-${currentStage.color}-300`} />
                                 </div>
                                 
                                 <div className="text-center w-32">
                                     <p className={`text-[10px] font-bold text-${currentStage.color}-700 bg-${currentStage.color}-100 px-2 py-0.5 rounded-full inline-block mb-1`}>
                                         Fine-Tuning
                                     </p>
                                     <p className="text-[9px] text-gray-400 leading-tight">
                                         {step > 1 && "Inherits weights from prev. stage"}
                                     </p>
                                 </div>
                             </div>

                             {/* Output Card */}
                             <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm h-full flex flex-col relative overflow-hidden">
                                 <div className={`absolute top-0 left-0 w-1 h-full bg-${currentStage.color}-500`}></div>
                                 <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
                                     <Target className={`w-4 h-4 text-${currentStage.color}-500`} />
                                     <span className="text-xs font-bold text-gray-500 uppercase">Target Output</span>
                                 </div>
                                 <div className={`flex-1 flex items-center justify-center rounded-lg p-3 bg-${currentStage.color}-50 overflow-y-auto`}>
                                     <p className={`font-mono text-[10px] text-center whitespace-pre-wrap leading-relaxed font-bold text-${currentStage.color}-800 w-full`}>
                                         {currentStage.output}
                                     </p>
                                 </div>
                             </div>

                         </div>

                         {/* Control Bar */}
                         <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-4">
                             <div className="text-xs text-gray-400">
                                 Step {step} of 4: {currentStage.modelDesc}
                             </div>
                             <div className="flex gap-2">
                                 <button 
                                    onClick={() => { setStep(s => Math.max(1, s - 1)); setIsPlaying(false); }}
                                    disabled={step === 1}
                                    className="p-2 hover:bg-gray-200 rounded-full disabled:opacity-30 transition-colors"
                                 >
                                     <ChevronLeft className="w-5 h-5 text-gray-600" />
                                 </button>
                                 <button 
                                    onClick={() => setIsPlaying(!isPlaying)}
                                    className="flex items-center gap-2 px-4 py-1.5 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors text-xs font-bold"
                                 >
                                     {isPlaying ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
                                     {isPlaying ? "Pause" : "Auto Play"}
                                 </button>
                                 <button 
                                    onClick={() => { setStep(s => Math.min(4, s + 1)); setIsPlaying(false); }}
                                    disabled={step === 4}
                                    className="p-2 hover:bg-gray-200 rounded-full disabled:opacity-30 transition-colors"
                                 >
                                     <ChevronRight className="w-5 h-5 text-gray-600" />
                                 </button>
                             </div>
                         </div>
                     </div>
                ) : (
                    // R3 VIEW
                    <div className="w-full h-full flex flex-row items-center justify-center gap-12 animate-in zoom-in duration-300">
                        
                        {/* Retrieval Side */}
                        <div className="w-1/2 flex flex-col items-center gap-4 border-r border-slate-200 pr-8">
                             <div className="flex items-center gap-2 mb-2">
                                <ScanSearch className="w-5 h-5 text-indigo-600" />
                                <h4 className="font-bold text-slate-700">Hard Negative Mining</h4>
                             </div>
                             
                             <div className="relative w-64 h-64 bg-white border-2 border-slate-100 rounded-full flex items-center justify-center shadow-inner">
                                  {/* Grid Lines */}
                                  <div className="absolute inset-0 rounded-full border border-slate-50 opacity-50" style={{backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>

                                  {/* User Query Vector */}
                                  <div className="absolute w-4 h-4 bg-blue-600 rounded-full z-20 shadow-lg shadow-blue-500/50 flex items-center justify-center">
                                      <span className="text-[8px] text-white font-bold">Q</span>
                                  </div>
                                  
                                  {/* Golden Relation */}
                                  <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-emerald-500 rounded-full z-10 animate-pulse flex items-center justify-center shadow-md">
                                      <span className="text-[8px] text-white font-bold">+</span>
                                  </div>
                                  <span className="absolute top-1/4 right-1/4 -mt-5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1 rounded">Golden</span>

                                  {/* Hard Negative */}
                                  <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-red-500 rounded-full z-10 flex items-center justify-center shadow-md">
                                      <span className="text-[8px] text-white font-bold">-</span>
                                  </div>
                                  <span className="absolute top-1/3 right-1/3 mt-5 text-[10px] font-bold text-red-700 bg-red-50 px-1 rounded">Hard Neg</span>
                                  
                                  {/* Easy Negative (Far away) */}
                                  <div className="absolute bottom-10 left-10 w-2 h-2 bg-gray-300 rounded-full"></div>
                             </div>

                             {/* Examples Box */}
                             <div className="mt-4 bg-slate-50 p-3 rounded-lg border border-slate-200 w-full">
                                <h5 className="text-xs font-bold text-slate-700 mb-2">Training Data Example</h5>
                                <div className="space-y-2 text-[10px]">
                                    <div className="flex gap-2">
                                        <span className="font-bold text-slate-500 w-16 flex-shrink-0">Question:</span>
                                        <span className="text-slate-800">"What did Nicolas Cage name his son?"</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="font-bold text-emerald-600 w-16 flex-shrink-0">Golden (+):</span>
                                        <code className="bg-emerald-50 text-emerald-700 px-1 rounded">people.person.children</code>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="font-bold text-red-600 w-16 flex-shrink-0">Hard Neg (-):</span>
                                        <code className="bg-red-50 text-red-700 px-1 rounded">people.person.parents</code>
                                    </div>
                                    <div className="text-slate-400 italic text-[9px] mt-1 pl-18">
                                        (Similar embeddings, but incorrect semantics)
                                    </div>
                                </div>
                             </div>
                        </div>

                        {/* Training Side */}
                        <div className="w-1/2 flex flex-col items-center gap-4">
                             <div className="flex items-center gap-2 mb-2">
                                <Magnet className="w-5 h-5 text-emerald-600" />
                                <h4 className="font-bold text-slate-700">Contrastive Loss</h4>
                             </div>
                             
                             <div className="flex flex-col gap-4 w-full max-w-xs">
                                  {/* Pull Positive */}
                                  <div className="flex items-center gap-4 p-4 bg-white border border-emerald-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                       <div className="bg-emerald-100 p-2 rounded-lg">
                                            <ArrowLeftRight className="w-5 h-5 text-emerald-600" />
                                       </div>
                                       <div className="flex flex-col">
                                           <span className="text-xs font-bold text-emerald-800 uppercase">Pull Together</span>
                                           <span className="text-[10px] text-emerald-600">Maximize sim(Q, Golden)</span>
                                       </div>
                                  </div>

                                  {/* Push Negative */}
                                  <div className="flex items-center gap-4 p-4 bg-white border border-red-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                       <div className="bg-red-100 p-2 rounded-lg">
                                            <Split className="w-5 h-5 text-red-600" />
                                       </div>
                                       <div className="flex flex-col">
                                           <span className="text-xs font-bold text-red-800 uppercase">Push Apart</span>
                                           <span className="text-[10px] text-red-600">Minimize sim(Q, Hard Neg)</span>
                                       </div>
                                  </div>
                             </div>

                             <div className="bg-slate-900 p-3 rounded-lg text-[10px] font-mono text-emerald-400 mt-4 shadow-lg">
                                 Loss = -log( sim(q,r+) / Σ sim(q,r_i) )
                             </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
};

export const CompKBQAExampleDiagram = () => (
    <div className="w-full bg-white border border-slate-200 rounded-xl p-4 text-sm font-sans">
        <div className="mb-4 pb-4 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase">Question</span>
            <p className="text-lg font-bold text-slate-800">"What did Nicolas Cage name his son?"</p>
        </div>

        <div className="grid grid-cols-2 gap-8">
            {/* Left: Process Flow */}
            <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-1">
                     <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs font-bold">Generative Process</span>
                </div>
                
                <div className="relative pl-4 border-l-2 border-indigo-100 space-y-4">
                     <div className="flex flex-col">
                         <span className="text-[10px] text-slate-400 font-bold uppercase">1. Skeleton</span>
                         <span className="font-mono text-[10px] text-slate-600 bg-slate-50 p-1 rounded">
                             (AND (JOIN (R [REL]) [ENT]) (JOIN [REL] [ENT]))
                         </span>
                     </div>

                     <div className="flex flex-col">
                         <span className="text-[10px] text-slate-400 font-bold uppercase">2. Topic Entity</span>
                         <div className="flex gap-2">
                             <span className="text-[10px] font-bold bg-blue-50 px-1 rounded text-blue-700">Nicolas Cage</span>
                             <span className="text-[10px] font-bold bg-purple-50 px-1 rounded text-purple-700">Male (Latent)</span>
                         </div>
                    </div>

                    <div className="flex flex-col">
                         <span className="text-[10px] text-slate-400 font-bold uppercase">3. Relevant Relations (R3)</span>
                         <div className="flex flex-col gap-1">
                             <span className="text-[10px] font-mono bg-indigo-50 px-1 rounded text-indigo-700">people.person.children</span>
                             <span className="text-[10px] font-mono bg-indigo-50 px-1 rounded text-indigo-700">people.person.gender</span>
                         </div>
                    </div>
                </div>
            </div>

            {/* Right: Final Result */}
            <div className="flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-2">
                     <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs font-bold">Final Logical Form</span>
                </div>

                <div className="p-3 bg-emerald-50 rounded border border-emerald-200 font-mono text-[10px] text-emerald-800 break-all h-full flex items-center">
                    ( AND <br/>
                    &nbsp;&nbsp;( JOIN ( R <span className="font-bold">people.person.children</span> ) <br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="font-bold">[ Nicolas Cage ]</span> ) <br/>
                    &nbsp;&nbsp;( JOIN <span className="font-bold">people.person.gender</span> <br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="font-bold">[ Male ]</span> ) <br/>
                    )
                </div>
                
                <div className="mt-2 text-xs text-emerald-600 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    <span>Inferred "Male" from "son" correctly.</span>
                </div>
            </div>
        </div>
    </div>
);

export const GRVKBQADiagram = () => {
    const [step, setStep] = useState(0); // 0: Question, 1: Generation (Task1/2), 2: Grounding, 3: Validation
    const [hoveredLine, setHoveredLine] = useState<number | null>(null);
    const [hoveredCombo, setHoveredCombo] = useState<number | null>(null); // For Step 3 Validation

    const nextStep = () => setStep(s => Math.min(3, s + 1));
    const prevStep = () => setStep(s => Math.max(0, s - 1));

    // For Step 1 Interactivity
    const templateLines = [
        { id: 1, text: "1. result_1 = JOIN [REL_1] [ENT_1]", constraint: "[ENT_1] ➔ [res_1]" },
        { id: 2, text: "2. relation_1 = R [REL_2]", constraint: "Define relation_1" },
        { id: 3, text: "3. result_2 = JOIN relation_1 [ENT_2]", constraint: "[ENT_2] ➔ [res_2]" },
        { id: 4, text: "4. result_3 = AND result_1 result_2", constraint: "[res_1] + [res_2] ➔ [res_3]" },
        { id: 5, text: "5. relation_2 = R [REL_3]", constraint: "Define relation_2" },
        { id: 6, text: "6. [ANS] = JOIN relation_2 result_3", constraint: "[res_3] ➔ [ANS]" },
    ];

    return (
        <div className="w-full bg-slate-50 border border-slate-200 rounded-xl relative overflow-hidden flex flex-col h-full shadow-sm">
            
            {/* Diagram Header / Progress */}
            <div className="bg-white border-b border-slate-200 p-4 flex justify-between items-center">
                 <div className="flex items-center gap-2">
                     <Shield className="w-5 h-5 text-blue-600" />
                     <span className="font-bold text-slate-800">Structure-Aware Validation Process</span>
                 </div>
                 <div className="flex gap-1">
                     {['Question', 'Decoupled Gen', 'Semantic Grounding', 'Structure Validation'].map((label, i) => (
                         <div key={i} className={`h-1.5 w-12 rounded-full transition-colors ${step >= i ? 'bg-blue-600' : 'bg-slate-200'}`} title={label}></div>
                     ))}
                 </div>
            </div>

            {/* Main Interactive Area */}
            <div className="flex-1 p-6 relative overflow-hidden bg-slate-50/50">
                
                {/* STEP 0: QUESTION */}
                {step === 0 && (
                     <div className="w-full h-full flex flex-col items-center justify-center animate-in zoom-in duration-300">
                         <div className="bg-white border-2 border-blue-200 p-6 rounded-2xl shadow-lg text-center max-w-md">
                             <MessageSquare className="w-10 h-10 text-blue-500 mx-auto mb-4" />
                             <h3 className="text-xl font-bold text-slate-800 mb-2">Question Input</h3>
                             <p className="text-lg text-slate-600 font-medium">"Who plays Ken Barlow in Coronation Street?"</p>
                             <div className="mt-6 flex justify-center">
                                 <button onClick={nextStep} className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition-colors flex items-center gap-2">
                                     Start Generation <ArrowRight className="w-4 h-4" />
                                 </button>
                             </div>
                         </div>
                     </div>
                )}

                {/* STEP 1: DECOUPLED GEN */}
                {step === 1 && (
                    <div className="w-full h-full flex gap-6 animate-in slide-in-from-right duration-500">
                        {/* LEFT COLUMN: TASKS */}
                        <div className="flex-1 flex flex-col gap-4">
                            {/* Task 1: Template */}
                            <div className="flex-1 bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col">
                                <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-2">
                                    <Construction className="w-4 h-4 text-purple-600" />
                                    <span className="text-xs font-bold text-slate-700 uppercase">Task 1: Template Gen</span>
                                    <span className="ml-auto text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Hover Lines</span>
                                </div>
                                <div className="flex-1 bg-slate-900 rounded-lg p-3 overflow-y-auto leading-relaxed">
                                    {templateLines.map((line) => (
                                        <div 
                                            key={line.id}
                                            onMouseEnter={() => setHoveredLine(line.id)}
                                            onMouseLeave={() => setHoveredLine(null)}
                                            className={`font-mono text-[10px] cursor-pointer transition-colors px-1 py-0.5 rounded ${
                                                hoveredLine === line.id 
                                                ? 'bg-blue-600 text-white' 
                                                : 'text-green-400 hover:bg-slate-800'
                                            }`}
                                        >
                                            {line.text}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Task 2: Placeholder */}
                            <div className="flex-none bg-white border border-slate-200 rounded-xl p-4 shadow-sm h-1/3 flex flex-col">
                                <div className="flex items-center gap-2 mb-2 border-b border-slate-100 pb-2">
                                    <FileText className="w-4 h-4 text-blue-600" />
                                    <span className="text-xs font-bold text-slate-700 uppercase">Task 2: Placeholder Spec</span>
                                </div>
                                <div className="flex-1 overflow-y-auto space-y-1 bg-blue-50 rounded p-2 text-[10px] font-mono">
                                     <div><span className="text-blue-600 font-bold">[ENT_1]:</span> "Ken Barlow"</div>
                                     <div><span className="text-blue-600 font-bold">[ENT_2]:</span> "Coronation Street"</div>
                                     <div><span className="text-blue-600 font-bold">[REL_1]:</span> "tv...character"</div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: INTERACTIVE GRAPH */}
                        <div className="flex-1 bg-slate-800 rounded-xl p-4 shadow-inner relative border border-slate-700">
                             <div className="absolute top-4 left-4 z-10 flex items-center gap-2 text-white">
                                 <Network className="w-4 h-4 text-emerald-400" />
                                 <span className="text-xs font-bold uppercase">Query Structure Graph</span>
                             </div>

                             {/* Dynamic Constraint Text */}
                             <div className={`absolute top-4 right-4 z-10 text-[10px] font-mono bg-black/50 text-white px-2 py-1 rounded border border-white/20 transition-opacity ${hoveredLine ? 'opacity-100' : 'opacity-0'}`}>
                                 {hoveredLine ? templateLines.find(l => l.id === hoveredLine)?.constraint : ""}
                             </div>

                             {/* SVG GRAPH */}
                             <div className="w-full h-full flex items-center justify-center">
                                 <svg viewBox="0 0 300 200" className="w-full h-full">
                                     <defs>
                                         <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
                                             <polygon points="0 0, 6 2, 0 4" fill="#94a3b8" />
                                         </marker>
                                         <marker id="arrowhead-active" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
                                             <polygon points="0 0, 6 2, 0 4" fill="#3b82f6" />
                                         </marker>
                                     </defs>

                                     {/* Edges */}
                                     {/* ENT_1 -> res_1 */}
                                     <line x1="60" y1="50" x2="120" y2="50" 
                                        stroke={hoveredLine === 1 ? "#3b82f6" : "#475569"} 
                                        strokeWidth={hoveredLine === 1 ? "3" : "1.5"} 
                                        markerEnd={hoveredLine === 1 ? "url(#arrowhead-active)" : "url(#arrowhead)"}
                                     />
                                     {/* ENT_2 -> res_2 */}
                                     <line x1="60" y1="150" x2="120" y2="150" 
                                        stroke={hoveredLine === 3 ? "#3b82f6" : "#475569"} 
                                        strokeWidth={hoveredLine === 3 ? "3" : "1.5"} 
                                        markerEnd={hoveredLine === 3 ? "url(#arrowhead-active)" : "url(#arrowhead)"}
                                     />
                                     {/* res_1 -> res_3 (Merge) */}
                                     <path d="M 140 50 Q 180 50 190 90" fill="none"
                                         stroke={hoveredLine === 4 ? "#3b82f6" : "#475569"} 
                                         strokeWidth={hoveredLine === 4 ? "3" : "1.5"}
                                     />
                                      {/* res_2 -> res_3 (Merge) */}
                                     <path d="M 140 150 Q 180 150 190 110" fill="none"
                                         stroke={hoveredLine === 4 ? "#3b82f6" : "#475569"} 
                                         strokeWidth={hoveredLine === 4 ? "3" : "1.5"}
                                     />

                                     {/* res_3 -> ANS */}
                                     <line x1="210" y1="100" x2="260" y2="100" 
                                        stroke={hoveredLine === 6 ? "#3b82f6" : "#475569"} 
                                        strokeWidth={hoveredLine === 6 ? "3" : "1.5"} 
                                        markerEnd={hoveredLine === 6 ? "url(#arrowhead-active)" : "url(#arrowhead)"}
                                     />

                                     {/* Nodes */}
                                     <g transform="translate(40,50)">
                                         <circle r="15" fill={hoveredLine === 1 ? "#eff6ff" : "#1e293b"} stroke={hoveredLine === 1 ? "#3b82f6" : "#94a3b8"} strokeWidth="2" />
                                         <text textAnchor="middle" dy="3" fontSize="8" fill={hoveredLine === 1 ? "#1d4ed8" : "#94a3b8"} fontWeight="bold">ENT1</text>
                                     </g>
                                     <g transform="translate(40,150)">
                                         <circle r="15" fill={hoveredLine === 3 ? "#eff6ff" : "#1e293b"} stroke={hoveredLine === 3 ? "#3b82f6" : "#94a3b8"} strokeWidth="2" />
                                         <text textAnchor="middle" dy="3" fontSize="8" fill={hoveredLine === 3 ? "#1d4ed8" : "#94a3b8"} fontWeight="bold">ENT2</text>
                                     </g>

                                     {/* Intermediate Results */}
                                     <g transform="translate(140,50)">
                                         <circle r="12" fill={hoveredLine === 1 || hoveredLine === 4 ? "#dbeafe" : "#334155"} />
                                         <text textAnchor="middle" dy="3" fontSize="7" fill={hoveredLine === 1 || hoveredLine === 4 ? "#1e40af" : "#cbd5e1"}>res1</text>
                                     </g>
                                     <g transform="translate(140,150)">
                                         <circle r="12" fill={hoveredLine === 3 || hoveredLine === 4 ? "#dbeafe" : "#334155"} />
                                         <text textAnchor="middle" dy="3" fontSize="7" fill={hoveredLine === 3 || hoveredLine === 4 ? "#1e40af" : "#cbd5e1"}>res2</text>
                                     </g>

                                     {/* Intersection Node */}
                                     <g transform="translate(200,100)">
                                         <circle r="14" fill={hoveredLine === 4 || hoveredLine === 6 ? "#d1fae5" : "#064e3b"} stroke={hoveredLine === 4 ? "#10b981" : "none"} />
                                         <text textAnchor="middle" dy="3" fontSize="7" fill={hoveredLine === 4 || hoveredLine === 6 ? "#065f46" : "#6ee7b7"}>res3</text>
                                     </g>

                                     {/* Answer Node */}
                                     <g transform="translate(275,100)">
                                         <circle r="15" fill={hoveredLine === 6 ? "#22c55e" : "#14532d"} stroke={hoveredLine === 6 ? "#86efac" : "#166534"} strokeWidth="2" />
                                         <text textAnchor="middle" dy="3" fontSize="8" fill="white" fontWeight="bold">ANS</text>
                                     </g>

                                     {/* Labels */}
                                     <text x="90" y="45" fontSize="6" fill="#64748b" textAnchor="middle">[REL_1]</text>
                                     <text x="90" y="145" fontSize="6" fill="#64748b" textAnchor="middle">[REL_2]</text>
                                     <text x="235" y="95" fontSize="6" fill="#64748b" textAnchor="middle">[REL_3]</text>
                                 </svg>
                             </div>
                        </div>
                    </div>
                )}

                {/* STEP 2: SEMANTIC GROUNDING */}
                {step === 2 && (
                    <div className="w-full h-full flex flex-col gap-4 animate-in slide-in-from-right duration-500">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Search className="w-5 h-5 text-orange-500" />
                            <h4 className="font-bold text-slate-700">Semantic Grounding (Candidate Retrieval)</h4>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 flex-1">
                             <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                                 <h5 className="text-xs font-bold text-slate-500 uppercase mb-2">Entity Candidates [ENT_1]</h5>
                                 <div className="space-y-2">
                                     <div className="flex justify-between items-center bg-orange-50 p-2 rounded border border-orange-100">
                                         <span className="text-[10px] font-bold text-slate-700">m.015lwh</span>
                                         <span className="text-[9px] text-slate-400">Ken (Character)</span>
                                     </div>
                                     <div className="flex justify-between items-center bg-orange-50 p-2 rounded border border-orange-100">
                                         <span className="text-[10px] font-bold text-slate-700">m.03wfmt</span>
                                         <span className="text-[9px] text-slate-400">William (Actor)</span>
                                     </div>
                                     <div className="flex justify-between items-center bg-orange-50 p-2 rounded border border-orange-100 opacity-50">
                                         <span className="text-[10px] font-bold text-slate-700">m.07_n0v</span>
                                         <span className="text-[9px] text-slate-400">Ken (Misc)</span>
                                     </div>
                                 </div>
                             </div>

                             <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                                 <h5 className="text-xs font-bold text-slate-500 uppercase mb-2">Relation Candidates [REL_1]</h5>
                                  <div className="space-y-2">
                                     <div className="flex justify-between items-center bg-blue-50 p-2 rounded border border-blue-100">
                                         <span className="text-[10px] font-mono text-blue-800 break-all">tv.regular_tv_appearance.character</span>
                                     </div>
                                      <div className="flex justify-between items-center bg-blue-50 p-2 rounded border border-blue-100 opacity-50">
                                         <span className="text-[10px] font-mono text-blue-800 break-all">tv.regular_tv_appearance.actor</span>
                                     </div>
                                 </div>
                             </div>
                        </div>
                        <p className="text-center text-xs text-gray-400 italic">Retrieving all potential matches from KB...</p>
                    </div>
                )}

                {/* STEP 3: VALIDATION */}
                {step === 3 && (
                    <div className="w-full h-full flex gap-4 animate-in slide-in-from-right duration-500">
                        {/* Logic Column */}
                        <div className="w-1/3 bg-slate-800 rounded-xl p-4 text-white flex flex-col relative overflow-hidden">
                             <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-2 z-10">
                                 <Network className="w-4 h-4 text-emerald-400" />
                                 <span className="text-xs font-bold uppercase">Constraint Source</span>
                             </div>
                             
                             {/* Detail Graph Visualization for Validation */}
                             <div className="flex-1 relative border border-slate-600 rounded-lg bg-slate-900 mb-4 flex items-center justify-center">
                                 {/* Reuse simplified SVG structure to show validation logic */}
                                 <svg viewBox="0 0 100 100" className="w-full h-full max-w-[180px]">
                                      <defs>
                                         <marker id="arrowhead-val" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
                                             <polygon points="0 0, 6 2, 0 4" fill="#94a3b8" />
                                         </marker>
                                      </defs>
                                      
                                      {/* Edge being checked */}
                                      <line x1="20" y1="20" x2="80" y2="20" 
                                        stroke={hoveredCombo === 1 ? "#22c55e" : hoveredCombo === 2 ? "#ef4444" : "#475569"} 
                                        strokeWidth={hoveredCombo ? "3" : "1.5"} 
                                        markerEnd="url(#arrowhead-val)"
                                      />
                                      
                                      {/* Nodes */}
                                      <circle cx="20" cy="20" r="10" fill={hoveredCombo === 1 ? "#dcfce7" : hoveredCombo === 2 ? "#fee2e2" : "#1e293b"} />
                                      <text x="20" y="23" fontSize="8" textAnchor="middle" fill={hoveredCombo === 1 ? "#15803d" : hoveredCombo === 2 ? "#b91c1c" : "#94a3b8"}>E1</text>
                                      
                                      <circle cx="80" cy="20" r="8" fill="#334155" />
                                      <text x="80" y="23" fontSize="6" textAnchor="middle" fill="#cbd5e1">res</text>

                                      <text x="50" y="15" fontSize="6" textAnchor="middle" fill="#cbd5e1">[REL_1]</text>
                                      
                                      {/* Status Text */}
                                      <text x="50" y="50" fontSize="8" textAnchor="middle" fill={hoveredCombo === 1 ? "#22c55e" : hoveredCombo === 2 ? "#ef4444" : "transparent"} fontWeight="bold">
                                          {hoveredCombo === 1 ? "MATCH" : hoveredCombo === 2 ? "MISMATCH" : ""}
                                      </text>
                                 </svg>
                             </div>

                             <div className="bg-slate-700 p-2 rounded text-[9px] font-mono text-emerald-300">
                                 Constraint:<br/>
                                 Query Graph requires [ENT_1] to have outgoing [REL_1] edge.
                             </div>
                        </div>

                        {/* Validation Column */}
                        <div className="flex-1 flex flex-col gap-3">
                            <div className="flex items-center gap-2">
                                <Shield className="w-5 h-5 text-emerald-600" />
                                <span className="font-bold text-slate-800">Combination Check</span>
                            </div>
                            <p className="text-[10px] text-gray-500 mb-2">Hover over combinations to validate against Graph Topology.</p>

                            {/* Case 1: Success */}
                            <div 
                                onMouseEnter={() => setHoveredCombo(1)}
                                onMouseLeave={() => setHoveredCombo(null)}
                                className={`bg-white border-2 rounded-xl p-3 shadow-sm flex items-center justify-between transition-all cursor-pointer ${hoveredCombo === 1 ? 'border-emerald-500 bg-emerald-50' : 'border-emerald-100 hover:border-emerald-300'}`}
                            >
                                 <div className="flex flex-col">
                                     <span className="text-xs font-bold text-slate-800">Combination 1 (Ken)</span>
                                     <div className="flex items-center gap-2 mt-1">
                                         <span className="bg-orange-50 text-orange-800 px-1 rounded text-[10px] font-mono">m.015lwh</span>
                                         <ArrowRight className="w-3 h-3 text-gray-300" />
                                         <span className="bg-blue-50 text-blue-800 px-1 rounded text-[10px] font-mono">...character</span>
                                     </div>
                                 </div>
                                 <div className="flex flex-col items-end">
                                      <div className="flex items-center gap-1 text-emerald-600 font-bold text-xs bg-emerald-50 px-2 py-1 rounded-full border border-emerald-200">
                                          <CheckCircle className="w-3 h-3" /> Valid
                                      </div>
                                      <span className="text-[8px] text-slate-400 mt-1">Topology Matches</span>
                                 </div>
                            </div>

                             {/* Case 2: Fail */}
                             <div 
                                onMouseEnter={() => setHoveredCombo(2)}
                                onMouseLeave={() => setHoveredCombo(null)}
                                className={`bg-white border-2 rounded-xl p-3 shadow-sm flex items-center justify-between transition-all cursor-pointer ${hoveredCombo === 2 ? 'border-red-500 bg-red-50' : 'border-red-100 hover:border-red-300'}`}
                            >
                                 <div className="flex flex-col">
                                     <span className="text-xs font-bold text-slate-800">Combination 2 (William)</span>
                                     <div className="flex items-center gap-2 mt-1">
                                         <span className="bg-orange-50 text-orange-800 px-1 rounded text-[10px] font-mono">m.03wfmt</span>
                                         <ArrowRight className="w-3 h-3 text-gray-300" />
                                         <span className="bg-blue-50 text-blue-800 px-1 rounded text-[10px] font-mono">...character</span>
                                     </div>
                                 </div>
                                 <div className="flex flex-col items-end">
                                      <div className="flex items-center gap-1 text-red-600 font-bold text-xs bg-red-50 px-2 py-1 rounded-full border border-red-200">
                                          <XCircle className="w-3 h-3" /> Invalid
                                      </div>
                                      <span className="text-[8px] text-slate-400 mt-1">Structure Mismatch</span>
                                 </div>
                            </div>
                            
                            <div className="mt-auto bg-emerald-50 border border-emerald-200 p-3 rounded-lg text-center">
                                <span className="text-emerald-800 font-bold text-sm">Valid Candidates passed to Execution</span>
                            </div>
                        </div>
                    </div>
                )}

            </div>

            {/* Navigation Footer */}
            <div className="p-4 bg-white border-t border-slate-200 flex justify-between">
                <button onClick={prevStep} disabled={step === 0} className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg font-bold text-sm disabled:opacity-50 hover:bg-slate-200 transition-colors">
                    Previous
                </button>
                <button onClick={nextStep} disabled={step === 3} className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm disabled:opacity-50 hover:bg-blue-700 transition-colors">
                    {step === 3 ? "Finished" : "Next Step"}
                </button>
            </div>
        </div>
    );
};

export const SGKBQADiagram = () => {
    const [step, setStep] = useState(0);
    const [hoverRel, setHoverRel] = useState<number | null>(null);
    const [hoverClass, setHoverClass] = useState<number | null>(null);

    const nextStep = () => setStep(s => Math.min(3, s + 1));
    const prevStep = () => setStep(s => Math.max(0, s - 1));

    const relationCandidates = [
        { id: 1, label: 'book.literary_series.author', score: 0.93, domain: 'book.literary_series', range: 'book.author' },
        { id: 2, label: 'book.written_work.author', score: 0.88, domain: 'book.written_work', range: 'book.author' },
        { id: 3, label: 'book.book.subjects', score: 0.42, domain: 'book.book', range: 'book.subject' },
    ];

    const classCandidates = [
        { id: 1, label: 'book.literary_series', score: 0.89 },
        { id: 2, label: 'book.written_work', score: 0.81 },
        { id: 3, label: 'book.author', score: 0.77 },
    ];

    const entityCandidates = [
        { id: 1, mid: 'm.078ffw', label: 'Harry Potter (Series) — class: book.literary_series', score: 0.93 },
        { id: 2, mid: 'm.03467x', label: 'Harry Potter (Character) — class: book.book_character', score: 0.68 },
        { id: 3, mid: 'm.hp_misc', label: 'Harry Potter (Misc)', score: 0.21 },
    ];

    return (
        <div className="w-full bg-slate-50 border border-slate-200 rounded-xl relative overflow-hidden flex flex-col h-full shadow-sm">
            <div className="bg-white border-b border-slate-200 p-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <span className="font-bold text-slate-800">Schema-Guided KBQA Process</span>
                </div>
                <div className="flex gap-1">
                    {['Question', 'Relation/Class Retrieval', 'Entity Retrieval & Ranking', 'Logical Form Generation'].map((label, i) => (
                        <div key={i} className={`h-1.5 w-12 rounded-full transition-colors ${step >= i ? 'bg-blue-600' : 'bg-slate-200'}`} title={label}></div>
                    ))}
                </div>
            </div>

            <div className="flex-1 p-6 relative overflow-hidden bg-slate-50/50">
                {step === 0 && (
                    <div className="w-full h-full flex flex-col items-center justify-center animate-in zoom-in duration-300">
                        <div className="bg-white border-2 border-blue-200 p-6 rounded-2xl shadow-lg text-center max-w-md">
                            <MessageSquare className="w-10 h-10 text-blue-500 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-slate-800 mb-2">Question Input</h3>
                            <p className="text-lg text-slate-600 font-medium">"Who is the author of Harry Potter?"</p>
                            <div className="mt-6 flex justify-center">
                                <button onClick={nextStep} className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition-colors flex items-center gap-2">
                                    Start Retrieval <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {step === 1 && (
                    <div className="w-full h-full flex gap-6 animate-in slide-in-from-right duration-500">
                        <div className="flex-1 bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col">
                            <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-2">
                                <Search className="w-4 h-4 text-orange-600" />
                                <span className="text-xs font-bold text-slate-700 uppercase">Relation Retrieval</span>
                                <span className="ml-auto text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Hover Items</span>
                            </div>
                            <div className="flex-1 overflow-y-auto space-y-2">
                                {relationCandidates.map(r => (
                                    <div
                                        key={r.id}
                                        onMouseEnter={() => setHoverRel(r.id)}
                                        onMouseLeave={() => setHoverRel(null)}
                                        className={`flex flex-col gap-1 p-2 rounded border text-[10px] font-mono ${hoverRel === r.id ? 'border-blue-400 bg-blue-50 text-blue-800' : 'border-slate-200 bg-white text-slate-700'}`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="break-all">{r.label}</span>
                                            <span className="text-[9px] text-slate-400">{Math.round(r.score * 100)}%</span>
                                        </div>
                                        <div className="text-[9px] text-slate-500">
                                            [D] {r.domain}  [R] {r.range}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex-1 bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col">
                            <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-2">
                                <Layers className="w-4 h-4 text-indigo-600" />
                                <span className="text-xs font-bold text-slate-700 uppercase">Sketch Generation</span>
                            </div>
                            <div className="flex-1 overflow-y-auto space-y-2">
                                <div className="bg-slate-900 rounded p-3 text-[10px] font-mono text-green-400">
                                    Input:
                                    <br/>
                                    q &lt;relation&gt; book.written_work.author; book.literary_series.author; ...
                                </div>
                                <div className="bg-slate-800 rounded p-3 text-[10px] font-mono text-green-400">
                                    Sketch:
                                    <br/>
                                    (AND &lt;class&gt; (JOIN (R &lt;relation&gt;) Harry Potter))
                                </div>
                                <div className="text-[9px] text-slate-500">Mention extracted: "Harry Potter"</div>
                            </div>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="w-full h-full flex flex-col gap-4 animate-in slide-in-from-right duration-500">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Database className="w-5 h-5 text-orange-500" />
                            <h4 className="font-bold text-slate-700">Entity Retrieval & Ranking</h4>
                        </div>
                        <div className="grid grid-cols-2 gap-4 flex-1">
                            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                                <h5 className="text-xs font-bold text-slate-500 uppercase mb-2">Mention: Harry Potter</h5>
                                <div className="space-y-2">
                                    {entityCandidates.map(e => (
                                        <div key={e.id} className={`flex items-center justify-between p-2 rounded border ${e.id === 1 ? 'bg-orange-50 border-orange-200' : 'bg-white border-slate-200'}`}>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-bold text-slate-700">{e.mid}</span>
                                                <span className="text-[9px] text-slate-400">{e.label}</span>
                                            </div>
                                            <span className="text-[9px] text-slate-400">{Math.round(e.score * 100)}%</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-[10px] text-gray-400 mt-2">Prune by popularity and adjacency.</p>
                            </div>
                            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                                <h5 className="text-xs font-bold text-slate-500 uppercase mb-2">Schema Context</h5>
                                <div className="bg-slate-800 rounded p-3 text-[10px] font-mono text-green-400">
                                    [D] book.literary_series [N] book.literary_series.author [R] book.author
                                    <br />
                                    [D] book.written_work   [N] book.written_work.author   [R] book.author
                                    <br />
                                    [ID] m.078ffw [N] Harry Potter [C] book.literary_series
                                    <br />
                                    [ID] m.03467x [N] Harry Potter [C] book.book_character
                                </div>
                                <p className="text-[10px] text-gray-400 mt-2">Top-k per mention retained.</p>
                            </div>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="w-full h-full flex gap-4 animate-in slide-in-from-right duration-500">
                        <div className="flex-[1.2] bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col">
                            <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-2">
                                <FileText className="w-4 h-4 text-blue-600" />
                                <span className="text-xs font-bold text-slate-700 uppercase">LLM Input Context</span>
                            </div>
                            <div className="bg-slate-900 rounded-lg p-3 text-[10px] font-mono text-green-400 space-y-2">
                                <div>
                                    Question: Who is the author of Harry Potter?
                                </div>
                                <div>
                                    Candidate relations:
                                    <br />
                                    [D] book.written_work [N] book.written_work.author [R] book.author
                                    <br />
                                    [D] book.literary_series [N] book.literary_series.author [R] book.author
                                </div>
                                <div>
                                    Candidate entities:
                                    <br />
                                    [ID] m.078ffw [N] Harry Potter [C] book.literary_series
                                    <br />
                                    [ID] m.03467x [N] Harry Potter [C] book.book_character
                                </div>
                                <div>
                                    Please output the S-expression logical form:
                                </div>
                            </div>
                            <div className="mt-4 flex items-center gap-2 mb-2 border-b border-slate-100 pb-2">
                                <FileText className="w-4 h-4 text-emerald-600" />
                                <span className="text-xs font-bold text-slate-700 uppercase">LLM Output (S-Expression)</span>
                            </div>
                            <div className="flex-1 bg-slate-900 rounded-lg p-3 overflow-y-auto leading-relaxed text-[10px] font-mono text-green-400">
                                (AND book.author 
                                     (JOIN (R book.literary_series.author) m.078ffw))
                            </div>
                            <div className="mt-2 text-xs text-emerald-600 flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" />
                                <span>Valid under schema constraints.</span>
                            </div>
                        </div>

                        <div className="w-1/3 flex flex-col gap-3">
                            <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg text-[10px] text-slate-700">
                                不在检索阶段拍板实体。保留多个候选到生成阶段，由 LLM + schema 联合选择，确保 domain / range / class 匹配（延迟消歧）。
                            </div>
                            <div className="bg-white border border-slate-200 p-3 rounded-lg text-center">
                                <span className="text-slate-800 font-bold text-xs">Stage 3: 模型生成</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="p-4 bg-white border-t border-slate-200 flex justify-between">
                <button onClick={prevStep} disabled={step === 0} className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg font-bold text-sm disabled:opacity-50 hover:bg-slate-200 transition-colors">
                    Previous
                </button>
                <button onClick={nextStep} disabled={step === 3} className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm disabled:opacity-50 hover:bg-blue-700 transition-colors">
                    {step === 3 ? 'Finished' : 'Next Step'}
                </button>
            </div>
        </div>
    );
};

export const ToGDiagram = () => {
    // States: 0: Start, 1: Hop 1 (Think), 2: Hop 1 (Move), 3: Hop 2 (Think), 4: Hop 2 (Move), 5: Finish
    const [step, setStep] = useState(0);
    const [cost, setCost] = useState(0);
    
    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        if (step > 0 && step < 5) {
            timer = setTimeout(() => {
                setStep(s => s + 1);
                setCost(c => c + (step % 2 !== 0 ? 15 : 0)); // Add cost on thinking steps
            }, 2000);
        }
        return () => clearTimeout(timer);
    }, [step]);

    const reset = () => {
        setStep(0);
        setCost(0);
    };

    const start = () => setStep(1);

    return (
        <div className="w-full h-full bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col shadow-sm relative overflow-hidden">
             
             {/* Header Stats */}
             <div className="absolute top-4 right-4 flex gap-4">
                 <div className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2">
                     <Coins className="w-4 h-4 text-yellow-500" />
                     <div className="flex flex-col">
                         <span className="text-[9px] text-gray-400 font-bold uppercase">Token Cost</span>
                         <span className={`text-xs font-mono font-bold ${cost > 20 ? 'text-red-600' : 'text-slate-700'}`}>{cost * 124} tk</span>
                     </div>
                 </div>
                 <div className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2">
                     <Clock className="w-4 h-4 text-blue-500" />
                     <div className="flex flex-col">
                         <span className="text-[9px] text-gray-400 font-bold uppercase">Latency</span>
                         <span className={`text-xs font-mono font-bold ${step > 3 ? 'text-red-600' : 'text-slate-700'}`}>{step * 0.8}s</span>
                     </div>
                 </div>
             </div>

             <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                 <Brain className="w-5 h-5 text-purple-600" />
                 Think-on-Graph Process
             </h4>

             <div className="flex-1 relative flex items-center justify-center">
                 {/* Graph Background */}
                 <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                     <svg width="400" height="200" viewBox="0 0 400 200">
                         {/* Nodes */}
                         <circle cx="50" cy="100" r="15" fill="#cbd5e1" />
                         <circle cx="150" cy="50" r="15" fill="#cbd5e1" />
                         <circle cx="150" cy="150" r="15" fill="#cbd5e1" />
                         <circle cx="250" cy="100" r="15" fill="#cbd5e1" />
                         <circle cx="350" cy="100" r="15" fill="#cbd5e1" />
                         
                         {/* Edges */}
                         <line x1="65" y1="100" x2="135" y2="50" stroke="#94a3b8" strokeWidth="2" />
                         <line x1="65" y1="100" x2="135" y2="150" stroke="#94a3b8" strokeWidth="2" />
                         <line x1="165" y1="50" x2="235" y2="100" stroke="#94a3b8" strokeWidth="2" />
                         <line x1="165" y1="150" x2="235" y2="100" stroke="#94a3b8" strokeWidth="2" />
                         <line x1="265" y1="100" x2="335" y2="100" stroke="#94a3b8" strokeWidth="2" />
                     </svg>
                 </div>

                 {/* Active Agent Overlay */}
                 <div className="relative w-[400px] h-[200px]">
                     {/* Agent */}
                     <div 
                        className="absolute w-12 h-12 bg-white border-2 border-purple-600 rounded-full shadow-xl z-20 flex items-center justify-center transition-all duration-1000 ease-in-out"
                        style={{
                            left: step === 0 ? 50 : step < 3 ? 150 : step < 5 ? 250 : 350,
                            top: step === 0 ? 100 : step < 3 ? 50 : 100,
                            transform: 'translate(-50%, -50%)'
                        }}
                     >
                         <Brain className="w-6 h-6 text-purple-600" />
                     </div>

                     {/* Thought Bubble */}
                     {step % 2 !== 0 && step < 5 && (
                         <div 
                            className="absolute bg-slate-800 text-white p-3 rounded-xl rounded-bl-none z-30 max-w-[180px] animate-in fade-in zoom-in slide-in-from-bottom-2"
                            style={{
                                left: (step === 0 ? 50 : step < 3 ? 150 : 250) + 20,
                                top: (step === 0 ? 100 : step < 3 ? 50 : 100) - 60,
                            }}
                         >
                             <div className="flex items-center gap-1.5 mb-1">
                                 <Loader2 className="w-3 h-3 animate-spin text-purple-400" />
                                 <span className="text-[9px] font-bold text-purple-300 uppercase">Reasoning...</span>
                             </div>
                             <p className="text-[10px] leading-tight text-slate-300">
                                 {step === 1 ? "Start node 'Inception'. Neighbors: 'Cast', 'Director', 'Year'. 'Director' seems relevant to 'Who made'..." : 
                                  step === 3 ? "At 'Nolan'. Neighbors: 'Movies', 'Awards', 'Wife'. Query asks for 'Wife'..." : ""}
                             </p>
                         </div>
                     )}

                     {/* Path Highlight */}
                     <svg width="400" height="200" className="absolute inset-0 pointer-events-none">
                         {step >= 2 && <line x1="50" y1="100" x2="150" y2="50" stroke="#9333ea" strokeWidth="3" className="animate-in fade-in duration-1000" />}
                         {step >= 4 && <line x1="150" y1="50" x2="250" y2="100" stroke="#9333ea" strokeWidth="3" className="animate-in fade-in duration-1000" />}
                     </svg>
                 </div>
             </div>

             <div className="mt-4 flex justify-center">
                 {step === 0 || step === 5 ? (
                     <button onClick={step === 5 ? reset : start} className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-colors">
                         <PlayCircle className="w-4 h-4" />
                         {step === 5 ? "Replay Demo" : "Start Reasoning Agent"}
                     </button>
                 ) : (
                     <div className="text-sm text-slate-500 font-bold flex items-center gap-2">
                         <Loader2 className="w-4 h-4 animate-spin" />
                         LLM is traversing the graph...
                     </div>
                 )}
             </div>
        </div>
    );
}
