import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import SlideLayout from './components/SlideLayout';
import Hero from './components/Hero';
import { CompKBQAImpactChart, GRVImpactChart } from './components/AnalysisCharts';
import { ErrorDistributionPie } from './components/AnalysisCharts';
import { ChevronRight, ChevronLeft, Maximize2, AlertOctagon, GitMerge, SearchX, Terminal, Brain, Search, Lightbulb, PlugZap, RefreshCw, AlertTriangle, Loader2, ScanSearch, Waypoints, Filter, MousePointerClick, Replace, Unplug, Footprints, Anchor, Share2, FileSearch, Puzzle, Unlink, GitBranch, ShieldCheck, Database, LayoutTemplate, CheckCircle, Target, FileKey, Construction, Hammer, Ruler, ArrowRight, BarChart3, TrendingUp, Cpu, Network, Zap, Clock, Coins, MessageSquare } from 'lucide-react';
import { ChatKBQADiagram, ChatKBQADetailedDiagram, CompKBQADiagram, KBQABasicsDiagram, TraditionalMethodDiagram, VacuumGenerationDiagram, RGRDiagram, CompKBQAMethodologyDiagram, CompKBQAExampleDiagram, GRVKBQADiagram, SGKBQADiagram, GNNRAGConceptDiagram, GNNForwardProcessDiagram, ToGDiagram, GCRDecodingDiagram } from './components/ArchitectureDiagrams';

function App() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const TOTAL_SLIDES = 18;

  const nextSlide = useCallback(() => {
    setCurrentSlide(curr => Math.min(curr + 1, TOTAL_SLIDES));
  }, [TOTAL_SLIDES]);

  const prevSlide = useCallback(() => {
    setCurrentSlide(curr => Math.max(curr - 1, 1));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const renderSlideContent = () => {
    switch (currentSlide) {
      case 1:
        return <Hero onStart={() => setCurrentSlide(2)} />;
      case 2:
        return (
          <SlideLayout title="背景概念" subtitle="Foundations: Knowledge Graph & QA" currentSlide={2} totalSlides={TOTAL_SLIDES}>
             <div className="grid md:grid-cols-2 gap-12 items-center h-full">
                <div>
                   <h3 className="text-2xl font-bold text-gray-900 mb-6">什么是知识图谱 (Knowledge Graph)?</h3>
                   <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                     一种用<strong>图结构</strong>（节点和边）来描述真实世界及其关系的技术。它将非结构化的文本数据变成了计算机可精确查询的结构化知识。
                   </p>
                   <ul className="mb-8 space-y-3 text-gray-600 bg-slate-50 p-6 rounded-xl border border-slate-100">
                      <li className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-blue-500 rounded-full shadow-sm"></div> 
                        <span><strong>节点 (Node):</strong> 实体，如 <span className="font-mono text-blue-600 text-sm">Inception</span> (电影)</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-gray-400 rounded-full shadow-sm"></div> 
                        <span><strong>边 (Edge):</strong> 关系，如 <span className="font-mono text-gray-600 text-sm">directed_by</span> (执导)</span>
                      </li>
                   </ul>

                   <h3 className="text-2xl font-bold text-gray-900 mb-4">什么是 KBQA?</h3>
                   <p className="text-lg text-gray-700 leading-relaxed">
                     <strong>Knowledge Base Question Answering</strong>。
                     <br/>
                     即让机器理解用户的自然语言问题，将其翻译成可在知识图谱上执行的结构化查询 (如 SPARQL)，从而获取精准答案。
                   </p>
                </div>
                <div className="flex flex-col items-center">
                   <KBQABasicsDiagram />
                   <p className="mt-6 text-sm text-gray-400 italic">图示：从自然语言到结构化查询的转化过程</p>
                </div>
             </div>
          </SlideLayout>
        );
      case 3:
        return (
          <SlideLayout title="传统方法的困境" subtitle="The 'Retrieve-then-Generate' Dilemma" currentSlide={3} totalSlides={TOTAL_SLIDES}>
             <div className="flex flex-col h-full gap-8">
                {/* Top: Diagram */}
                <div className="flex-1 flex flex-col items-center justify-center bg-gray-50/50 rounded-3xl border border-gray-100 p-8">
                   <h3 className="text-xl font-bold text-gray-800 mb-6 w-full text-center">“先检索，后生成”范式的连锁反应</h3>
                   <TraditionalMethodDiagram />
                </div>

                {/* Bottom: Key Challenges List */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                   <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <AlertOctagon className="w-5 h-5 text-red-600" />
                      关键挑战总结 (Key Challenges)
                   </h4>
                   <div className="grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                         <h5 className="font-bold text-gray-800 flex items-center gap-2">
                           <SearchX className="w-4 h-4 text-orange-500"/> 检索效率低
                         </h5>
                         <p className="text-sm text-gray-600 leading-relaxed">
                            (Low retrieval efficiency)<br/>
                            传统方法需要训练专门模型进行实体和关系的抽取与链接，流程繁琐。
                         </p>
                      </div>
                      <div className="space-y-2">
                         <h5 className="font-bold text-gray-800 flex items-center gap-2">
                            <GitMerge className="w-4 h-4 text-red-500"/> 错误传播
                         </h5>
                         <p className="text-sm text-gray-600 leading-relaxed">
                            (Error propagation)<br/>
                            不准确的检索结果会作为输入，严重影响后续语义解析的准确性。
                         </p>
                      </div>
                      <div className="space-y-2">
                         <h5 className="font-bold text-gray-800 flex items-center gap-2">
                            <SearchX className="w-4 h-4 text-gray-500"/> 流程冗余复杂
                         </h5>
                         <p className="text-sm text-gray-600 leading-relaxed">
                            (Complexity)<br/>
                            任务被分解为多个子任务，形成复杂的流水线，难以复现和迁移。
                         </p>
                      </div>
                   </div>
                </div>
             </div>
          </SlideLayout>
        );
      case 4:
         return (
             <SlideLayout title="ChatKBQA: 范式革命" subtitle="Introduction to 'Generate-then-Retrieve'" currentSlide={4} totalSlides={TOTAL_SLIDES}>
                 <div className="grid md:grid-cols-2 gap-12 items-center h-full">
                     <div className="space-y-8">
                         <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-xl">
                             <h3 className="text-2xl font-bold text-blue-900 mb-2 flex items-center gap-2">
                                 <RefreshCw className="w-6 h-6" /> 
                                 反转范式
                             </h3>
                             <p className="text-blue-800/80 leading-relaxed text-lg">
                                 ChatKBQA 的核心创新在于<strong>颠倒了传统的顺序</strong>。<br/>
                                 它不再“先检索片段再生成答案”，而是先利用LLM 的内置知识生成查询的<strong>逻辑骨架 (Logical Skeleton)</strong>，然后再去知识库中检索具体的实体进行填充。
                             </p>
                         </div>

                         <div className="space-y-6">
                             <h4 className="text-xl font-bold text-gray-900">核心优势 (Key Advantages)</h4>
                             <div className="grid gap-4">
                                 <div className="flex gap-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                     <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                                         <Brain className="w-5 h-5 text-purple-600" />
                                     </div>
                                     <div>
                                         <h5 className="font-bold text-gray-800">语义主导 (Semantic-First)</h5>
                                         <p className="text-sm text-gray-600">即使不看知识库，微调后的 LLM 也能以 91% 的准确率猜对问题的逻辑结构（如比较级、最高级、多跳关系）。</p>
                                     </div>
                                 </div>

                                 <div className="flex gap-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                     <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                                         <PlugZap className="w-5 h-5 text-green-600" />
                                     </div>
                                     <div>
                                         <h5 className="font-bold text-gray-800">即插即用 (Plug-and-Play)</h5>
                                         <p className="text-sm text-gray-600">解耦了 LLM 和 检索器。可以随意更换更强的 LLM (如 Llama-3) 或更快的检索算法 (如 SimCSE)。</p>
                                     </div>
                                 </div>
                             </div>
                         </div>
                     </div>

                     <div className="h-full flex items-center justify-center">
                         <ChatKBQADiagram />
                     </div>
                 </div>
             </SlideLayout>
         );
      case 5:
         return (
             <SlideLayout title="ChatKBQA: 深度机制演示" subtitle="Graph Query of Thoughts (GQoT) in Action" currentSlide={5} totalSlides={TOTAL_SLIDES}>
                 <div className="flex flex-col h-full gap-6">
                     <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-start gap-4">
                         <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shrink-0">Ex</div>
                         <div>
                             <h4 className="font-bold text-slate-800">演示案例: "本雅明·内塔尼亚胡担任政府职务的国家中最主要的宗教是什么？"</h4>
                            <p className="text-sm text-slate-500 mt-1">此问题涉及多跳推理：Netanyahu -&gt; Country -&gt; Religion -&gt; Most Predominant</p>
                         </div>
                     </div>
                     
                     <div className="flex-grow">
                        <ChatKBQADetailedDiagram />
                     </div>
                     
                     <div className="grid grid-cols-4 gap-4 text-center text-xs text-gray-400">
                         <div>Step 1: 微调 LLM 生成骨架</div>
                         <div>Step 2: 无监督实体检索</div>
                         <div>Step 3: 候选逻辑生成</div>
                         <div>Step 4: SPARQL 执行与回溯</div>
                     </div>
                 </div>
             </SlideLayout>
         );
      case 6:
          return (
              <SlideLayout title="新的挑战浮现：在真空中生成" subtitle="The Risk of KG-Agnostic Generation" currentSlide={6} totalSlides={TOTAL_SLIDES}>
                  <div className="grid md:grid-cols-2 gap-12 items-center h-full">
                      <div className="h-full flex flex-col justify-center gap-8">
                          <div>
                              <p className="text-xl text-gray-700 leading-relaxed font-medium">
                                  ChatKBQA 的“生成”步骤是 <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded-lg border border-red-100">与知识图谱无关的 (KG-Agnostic)</span>。
                              </p>
                              <p className="text-gray-600 mt-4 leading-relaxed">
                                  LLM 仅凭其在预训练中学习到的通用模式来构建逻辑骨架，而没有获取目标KG的具体信息。
                              </p>
                          </div>

                          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                  <Unplug className="w-5 h-5 text-gray-500" />
                                  这种“盲目”生成会导致什么问题？
                              </h4>
                              <ul className="space-y-4">
                                  <li className="flex gap-3">
                                      <div className="mt-1 w-2 h-2 rounded-full bg-red-500 shrink-0"></div>
                                      <p className="text-gray-600 text-sm">
                                          模型可能生成一个结构上看似合理，但与KG事实不符的逻辑形式（Schema Hallucination）。
                                      </p>
                                  </li>
                                  <li className="flex gap-3">
                                      <div className="mt-1 w-2 h-2 rounded-full bg-red-500 shrink-0"></div>
                                      <p className="text-gray-600 text-sm">
                                          尤其是在需要多跳推理时，LLM 可能无法准确预测正确的 <strong className="text-gray-800">关系链 (Relation Chain)</strong>，导致生成的路径在图谱中根本走不通。
                                      </p>
                                  </li>
                              </ul>
                          </div>
                          
                          <div className="flex items-center gap-3 p-4 bg-blue-50 text-blue-800 rounded-xl border border-blue-200">
                              <Footprints className="w-5 h-5" />
                              <p className="text-sm font-medium">为了解决这个问题，我们需要在生成阶段为LLM提供来自KG的“导航”。这引出了 RGR-KBQA 框架。</p>
                          </div>
                      </div>

                      <div className="h-full max-h-[500px]">
                          <VacuumGenerationDiagram />
                      </div>
                  </div>
              </SlideLayout>
          );
      case 7:
        return (
             <SlideLayout title="RGR-KBQA: 锚定知识" subtitle="Retrieve-Generate-Retrieve Framework" currentSlide={7} totalSlides={TOTAL_SLIDES}>
                 <div className="grid md:grid-cols-2 gap-12 items-center h-full">
                     <div className="space-y-8">
                         <div>
                             <h3 className="text-2xl font-bold text-indigo-900 mb-4">通过 R-G-R 框架锚定知识</h3>
                             <p className="text-lg text-gray-700 leading-relaxed">
                                 为了解决真空生成的幻觉，RGR-KBQA 在生成之前增加了一个关键的检索步骤，形成了 <strong>Retrieve-Generate-Retrieve</strong> 的三明治结构。
                             </p>
                         </div>

                         <div className="space-y-4">
                             <div className="flex items-start gap-3 p-4 bg-orange-50 border border-orange-100 rounded-xl">
                                 <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center shrink-0 text-orange-600 font-bold text-sm">R1</div>
                                 <div>
                                     <h4 className="font-bold text-orange-900">Context Injection (上下文注入)</h4>
                                     <p className="text-sm text-gray-600 mt-1">
                                         先使用子图检索提取与问题相关的“最优关系链”。这些真实的 KG 关系被作为提示（Prompt）喂给 LLM。
                                     </p>
                                 </div>
                             </div>

                             <div className="flex items-start gap-3 p-4 bg-purple-50 border border-purple-100 rounded-xl">
                                 <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center shrink-0 text-purple-600 font-bold text-sm">G</div>
                                 <div>
                                     <h4 className="font-bold text-purple-900">Guided Generation (引导生成)</h4>
                                     <p className="text-sm text-gray-600 mt-1">
                                         LLM 不再盲目猜测。它参考 R1 提供的真实关系来生成逻辑骨架，显著减少了结构性幻觉。
                                     </p>
                                 </div>
                             </div>
                             
                             <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                                 <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 text-blue-600 font-bold text-sm">R2</div>
                                 <div>
                                     <h4 className="font-bold text-blue-900">Refinement (无监督精修)</h4>
                                     <p className="text-sm text-gray-600 mt-1">
                                         最后通过无监督检索将生成的文本映射回精确的 KG 实体 ID，确保查询可执行。
                                     </p>
                                 </div>
                             </div>
                         </div>
                     </div>

                     <div className="h-full flex flex-col justify-center">
                         <RGRDiagram />
                     </div>
                 </div>
             </SlideLayout>
        );
      case 8:
         return (
            <SlideLayout title="探究错误的根源" subtitle="Root Cause: Coarse-Grained Task Formulation" currentSlide={8} totalSlides={TOTAL_SLIDES}>
               <div className="flex flex-col h-full gap-8 justify-center">
                  <div className="bg-slate-50 border-l-4 border-slate-400 p-6 rounded-r-xl">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                          生成逻辑形式是一个粗粒度 (Coarse-Grained) 任务
                      </h3>
                      <p className="text-slate-700 leading-relaxed text-lg">
                          直接让 LLM 根据自然语言问题生成完整的逻辑形式，模型需要同时处理<span className="font-bold text-slate-900">结构 (Structure)</span>、<span className="font-bold text-slate-900">实体 (Entity)</span>和<span className="font-bold text-slate-900">关系 (Relation)</span>。
                      </p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                          <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4">
                              <Puzzle className="w-8 h-8 text-orange-600" />
                          </div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2">骨架错误 (Skeleton Error)</h4>
                          <p className="text-sm text-gray-500 mb-4 flex-grow leading-relaxed">
                              查询组件嵌套错误，或整体结构与预期逻辑不符。
                          </p>
                          <div className="w-full pt-4 border-t border-gray-100">
                              <div className="text-3xl font-black text-orange-600">276 <span className="text-sm font-normal text-gray-400">次</span></div>
                              <div className="text-xs text-gray-400 mt-1">WebQSP Benchmark (1639 Qs)</div>
                          </div>
                      </div>

                      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
                              <Unlink className="w-8 h-8 text-red-600" />
                          </div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2">实体错误 (Entity Error)</h4>
                          <p className="text-sm text-gray-500 mb-4 flex-grow leading-relaxed">
                              实体名称不匹配，或幻觉出不存在的实体。
                          </p>
                          <div className="w-full pt-4 border-t border-gray-100">
                              <div className="text-3xl font-black text-red-600">364 <span className="text-sm font-normal text-gray-400">次</span></div>
                              <div className="text-xs text-gray-400 mt-1">WebQSP Benchmark</div>
                          </div>
                      </div>

                      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-4">
                              <GitBranch className="w-8 h-8 text-rose-600" />
                          </div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2">关系错误 (Relation Error)</h4>
                          <p className="text-sm text-gray-500 mb-4 flex-grow leading-relaxed">
                              错误识别实体间关系，或生成不存在的关系。
                          </p>
                          <div className="w-full pt-4 border-t border-gray-100">
                              <div className="text-3xl font-black text-rose-700">528 <span className="text-sm font-normal text-gray-400">次</span></div>
                              <div className="text-xs text-gray-400 mt-1">WebQSP Benchmark</div>
                          </div>
                      </div>
                  </div>

                  <div className="bg-slate-900 text-white p-6 rounded-xl flex items-center gap-4 shadow-lg">
                      <AlertTriangle className="w-8 h-8 text-yellow-400 shrink-0" />
                      <div>
                          <h4 className="font-bold text-lg text-yellow-400 mb-1">核心挑战 (Core Challenge)</h4>
                          <p className="text-slate-300">
                              任务制定过于粗糙 (Coarse-Grained Task Formulation) & 生成过程中缺乏KG感知信息 (Lack of KB-Aware Information)。
                          </p>
                      </div>
                  </div>
               </div>
            </SlideLayout>
         );
      case 9:
        return (
           <SlideLayout title="CompKBQA: 组件级任务分解" subtitle="Component-wise Task Decomposition" currentSlide={9} totalSlides={TOTAL_SLIDES}>
              <div className="grid md:grid-cols-2 gap-12 items-center h-full">
                  <div className="space-y-6">
                      <div className="bg-white p-6 rounded-2xl border border-red-100 shadow-sm">
                          <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
                              <AlertOctagon className="w-6 h-6" />
                              核心挑战 (Core Challenges)
                          </h3>
                          <ul className="space-y-4">
                              <li className="flex gap-3">
                                  <span className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-xs shrink-0">1</span>
                                  <div>
                                      <h4 className="font-bold text-gray-900 text-sm">粗粒度任务制定 (Coarse-Grained)</h4>
                                      <p className="text-xs text-gray-500 mt-1">直接让 LLM 生成完整逻辑形式会导致骨架、实体和关系错误频发。</p>
                                  </div>
                              </li>
                              <li className="flex gap-3">
                                  <span className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-xs shrink-0">2</span>
                                  <div>
                                      <h4 className="font-bold text-gray-900 text-sm">缺乏知识感知 (Lack of KB-Awareness)</h4>
                                      <p className="text-xs text-gray-500 mt-1">生成过程中没有利用知识图谱事实，导致“闭门造车”。</p>
                                  </div>
                              </li>
                          </ul>
                      </div>
                  </div>

                  <div className="space-y-6">
                      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-2xl border border-indigo-100 shadow-md">
                          <h3 className="text-xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
                              <ShieldCheck className="w-6 h-6" />
                              CompKBQA 解决方案
                          </h3>
                          <p className="text-indigo-800/80 mb-6 text-sm leading-relaxed">
                              <strong>1. 逻辑形式生成 (Logical Form Generation)</strong><br/>
                              通过指令微调 (Instruction Tuning) 逐步完成 4 个子任务。<br/>
                              <strong>2. 逻辑形式执行 (Logical Form Execution)</strong><br/>
                              将生成的组件映射到 KB 并检索答案。
                          </p>
                          <div className="grid grid-cols-2 gap-4">
                               <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                                   <LayoutTemplate className="w-6 h-6 mx-auto text-indigo-500 mb-2" />
                                   <span className="block text-xs font-bold text-indigo-900">任务分解 (Decomposition)</span>
                               </div>
                               <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                                   <FileKey className="w-6 h-6 mx-auto text-blue-500 mb-2" />
                                   <span className="block text-xs font-bold text-indigo-900">指令微调 (Instruct Tuning)</span>
                               </div>
                          </div>
                      </div>
                  </div>
              </div>
           </SlideLayout>
        );
      case 10:
        return (
            <SlideLayout title="方法论: 渐进式微调与 R3 检索" subtitle="Methodology: Progressive Fine-Tuning & R3 Training" currentSlide={10} totalSlides={TOTAL_SLIDES}>
                <div className="flex flex-col h-full gap-6 justify-center">
                    <CompKBQAMethodologyDiagram />
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm">
                            <h4 className="font-bold text-slate-800 text-sm mb-1">Step 1: Skeleton Generation</h4>
                            <p className="text-[10px] text-slate-500 leading-tight">
                                <strong>Input:</strong> Question<br/>
                                <strong>Output:</strong> 抽象骨架 (e.g. JOIN R [REL])<br/>
                                让模型专注于学习逻辑结构，忽略实体细节。
                            </p>
                        </div>
                        
                        <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm">
                             <h4 className="font-bold text-slate-800 text-sm mb-1">Step 2: Entity Generation</h4>
                             <p className="text-[10px] text-slate-500 leading-tight">
                                <strong>Input:</strong> Only Question<br/>
                                <strong>Output:</strong> Explicit & Latent Entities<br/>
                                从问题中提取显式实体(Cage)并推理潜在实体(Male)。
                            </p>
                        </div>

                         <div className="bg-white border border-indigo-200 rounded-lg p-3 shadow-sm ring-1 ring-indigo-50">
                             <h4 className="font-bold text-indigo-800 text-sm mb-1">Step 3: Relation Generation</h4>
                             <p className="text-[10px] text-indigo-600 leading-tight">
                                <strong>Input:</strong> Question + Candidate Relations<br/>
                                <strong>Output:</strong> Golden Relations<br/>
                                从 R3 检索的候选列表中筛选出正确的 children 和 gender 关系。
                            </p>
                        </div>

                        <div className="bg-white border border-emerald-200 rounded-lg p-3 shadow-sm">
                             <h4 className="font-bold text-emerald-800 text-sm mb-1">Step 4: Final Generation</h4>
                             <p className="text-[10px] text-emerald-600 leading-tight">
                                <strong>Input:</strong> Question + Entities + Relations<br/>
                                <strong>Output:</strong> Final Logical Form<br/>
                                填槽生成完整的 SPARQL S-Expression。
                            </p>
                        </div>
                    </div>
                </div>
            </SlideLayout>
        );
      case 11:
        return (
          <SlideLayout title="GRV-KBQA: 核心挑战与动机" subtitle="Motivation: Cognitive Load & Inefficiency" currentSlide={11} totalSlides={TOTAL_SLIDES}>
             <div className="flex flex-col h-full gap-8 justify-center">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="text-2xl font-bold text-blue-900 mb-6">现有方法的两大关键痛点</h3>
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                            现有 LLM-based KBQA 采用"一次性生成 + 对齐"的模式，导致了两个关键问题：
                        </p>
                        <div className="space-y-4">
                            <div className="bg-red-50 p-5 rounded-xl border border-red-200">
                                <h4 className="font-bold text-red-800 flex items-center gap-2 mb-2">
                                    <AlertTriangle className="w-5 h-5 text-red-600"/>
                                    1. 生成正确逻辑形式的挑战 (Cognitive Load)
                                </h4>
                                <p className="text-sm text-gray-700">
                                    "One-step generation" 要求模型同时学习查询的结构组合和语义接地。这种<strong>联合学习</strong>增加了模型的认知负荷，导致结构错误（如嵌套错误）和语义不匹配（生成不存在的实体或者关系）。
                                </p>
                            </div>
                            <div className="bg-orange-50 p-5 rounded-xl border border-orange-200">
                                <h4 className="font-bold text-orange-800 flex items-center gap-2 mb-2">
                                    <SearchX className="w-5 h-5 text-orange-600"/>
                                    2. 与知识库对齐的低效性 (Inefficiency)
                                </h4>
                                <p className="text-sm text-gray-700">
                                    在执行阶段，现有方法往往生成所有可能的候选实体/关系组合，而不考虑可用的剪枝优化。这导致了<strong>巨大的搜索空间</strong>，浪费大量时间在无效查询上。
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="h-full flex flex-col justify-center items-center gap-4 bg-slate-50 rounded-2xl p-8 border border-slate-200">
                         <div className="text-center mb-4">
                             <ShieldCheck className="w-16 h-16 text-blue-600 mx-auto mb-2" />
                             <h4 className="text-xl font-bold text-gray-800">GRV-KBQA 核心理念</h4>
                         </div>
                         <p className="text-center text-gray-600 leading-relaxed max-w-sm">
                             引入 <strong>Structure-Aware Validation</strong> 来验证逻辑形式的一致性和正确性，确保结构符合 KB 约束。
                         </p>
                         <div className="flex gap-2 mt-4">
                             <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-bold text-gray-500">Decoupled Gen</span>
                             <span className="px-3 py-1 bg-blue-100 border border-blue-200 rounded-full text-xs font-bold text-blue-700">Structure-Aware</span>
                         </div>
                    </div>
                </div>
             </div>
          </SlideLayout>
        );
      case 12:
        return (
          <SlideLayout title="GRV-KBQA: 交互式机制演示" subtitle="Interactive Demo: Decoupled Generation & Validation" currentSlide={12} totalSlides={TOTAL_SLIDES}>
             <div className="flex flex-col h-full gap-4">
                 <div className="flex-1 min-h-0">
                     <GRVKBQADiagram />
                 </div>
                 
                 <div className="grid md:grid-cols-3 gap-4 text-center">
                     <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                         <h4 className="font-bold text-slate-800 text-xs">Stage 1: Decoupled Gen</h4>
                         <p className="text-[10px] text-slate-500">生成抽象模板 + 填充文本内容 (Task 1 & 2)</p>
                     </div>
                     <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                         <h4 className="font-bold text-slate-800 text-xs">Stage 2: Grounding</h4>
                         <p className="text-[10px] text-slate-500">检索实体和关系的候选列表 (Candidates)</p>
                     </div>
                     <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                         <h4 className="font-bold text-slate-800 text-xs">Stage 3: Validation</h4>
                         <p className="text-[10px] text-slate-500">根据查询结构图过滤不兼容组合 (Constraints)</p>
                     </div>
                 </div>
             </div>
          </SlideLayout>
        );
      case 13:
        return (
          <SlideLayout title="SG-KBQA: 非I.I.D.泛化解决方案" subtitle="Schema-Guided Retrieval + Generation Framework" currentSlide={13} totalSlides={TOTAL_SLIDES}>
             <div className="flex flex-col h-full gap-4">
                 <div className="flex-1 min-h-0">
                     <SGKBQADiagram />
                 </div>
                 
                 <div className="grid md:grid-cols-3 gap-4 text-center">
                     <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                         <h4 className="font-bold text-slate-800 text-xs">Stage 1: Relation/Class Retrieval</h4>
                         <p className="text-[10px] text-slate-500">基于稠密检索获取关系与类别候选</p>
                     </div>
                     <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                         <h4 className="font-bold text-slate-800 text-xs">Stage 2: Entity Ranking</h4>
                         <p className="text-[10px] text-slate-500">基于模式上下文进行实体候选剪枝与排序</p>
                     </div>
                     <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                         <h4 className="font-bold text-slate-800 text-xs">Stage 3: 模型生成</h4>
                         <p className="text-[10px] text-slate-500">联合选择关系与实体，按 schema 生成逻辑式</p>
                     </div>
                 </div>
             </div>
          </SlideLayout>
        );
      case 14:
        return (
          <SlideLayout title="实证对比: 问题解决验证" subtitle="Empirical Comparison: CompKBQA & GRV-KBQA" currentSlide={14} totalSlides={TOTAL_SLIDES}>
             <div className="flex flex-col h-full gap-6">
                 {/* Intro Text */}
                 <div className="text-center max-w-3xl mx-auto mb-2">
                     <p className="text-slate-600 text-lg">
                         通过引入<strong>组件级分解</strong>与<strong>结构感知验证</strong>，两种方法分别在不同维度显著提升了系统性能。
                     </p>
                 </div>

                 <div className="grid md:grid-cols-2 gap-8 flex-1 min-h-0">
                     {/* CompKBQA Card */}
                     <div className="bg-white rounded-3xl p-1 border border-indigo-100 shadow-xl shadow-indigo-100/50 flex flex-col h-full overflow-hidden group hover:shadow-2xl hover:shadow-indigo-200/50 transition-all duration-300">
                         <div className="bg-indigo-50/80 p-6 pb-8 rounded-t-[1.3rem] border-b border-indigo-100 relative overflow-hidden">
                             {/* Background Pattern */}
                             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
                             
                             <div className="flex justify-between items-start relative z-10">
                                 <div className="flex items-center gap-3">
                                     <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-indigo-600 shadow-sm">
                                         <Puzzle className="w-6 h-6" />
                                     </div>
                                     <div>
                                         <h3 className="text-2xl font-black text-slate-800 tracking-tight">CompKBQA</h3>
                                         <div className="flex gap-2 mt-1">
                                             <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full uppercase tracking-wide">Decomposition</span>
                                         </div>
                                     </div>
                                 </div>
                             </div>
                             
                             <div className="mt-6 flex gap-4">
                                 <div className="flex-1 bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-indigo-100/50">
                                     <span className="block text-xs text-indigo-600 font-bold uppercase">Entity Errors</span>
                                     <span className="block text-3xl font-black text-slate-800">-36.3%</span>
                                 </div>
                                 <div className="flex-1 bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-indigo-100/50">
                                     <span className="block text-xs text-indigo-600 font-bold uppercase">Relation Errors</span>
                                     <span className="block text-3xl font-black text-slate-800">-14.6%</span>
                                 </div>
                             </div>
                         </div>

                         <div className="p-6 flex-1 flex flex-col min-h-0">
                             <div className="flex-1 min-h-0 relative">
                                <h4 className="absolute top-0 left-0 text-xs font-bold text-slate-400 uppercase">Error Reduction (WebQSP)</h4>
                                <div className="h-full pt-6">
                                    <CompKBQAImpactChart />
                                </div>
                             </div>
                             <div className="mt-4 pt-4 border-t border-slate-100">
                                 <p className="text-sm text-slate-600 leading-relaxed">
                                     <span className="text-indigo-600 font-bold">核心成效：</span> 通过分步生成，有效解决了粗粒度任务导致的幻觉问题。
                                 </p>
                             </div>
                         </div>
                     </div>

                     {/* GRV-KBQA Card */}
                     <div className="bg-white rounded-3xl p-1 border border-blue-100 shadow-xl shadow-blue-100/50 flex flex-col h-full overflow-hidden group hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-300">
                         <div className="bg-blue-50/80 p-6 pb-8 rounded-t-[1.3rem] border-b border-blue-100 relative overflow-hidden">
                             {/* Background Pattern */}
                             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
                             
                             <div className="flex justify-between items-start relative z-10">
                                 <div className="flex items-center gap-3">
                                     <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-blue-600 shadow-sm">
                                         <ShieldCheck className="w-6 h-6" />
                                     </div>
                                     <div>
                                         <h3 className="text-2xl font-black text-slate-800 tracking-tight">GRV-KBQA</h3>
                                         <div className="flex gap-2 mt-1">
                                             <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full uppercase tracking-wide">Validation</span>
                                         </div>
                                     </div>
                                 </div>
                             </div>

                             <div className="mt-6 flex gap-4">
                                 <div className="flex-1 bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-blue-100/50">
                                     <span className="block text-xs text-blue-600 font-bold uppercase">WebQSP EMR</span>
                                     <span className="block text-3xl font-black text-slate-800">+7.59%</span>
                                 </div>
                                 <div className="flex-1 bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-blue-100/50">
                                     <span className="block text-xs text-blue-600 font-bold uppercase">CWQ EMR</span>
                                     <span className="block text-3xl font-black text-slate-800">+13.4%</span>
                                 </div>
                             </div>
                         </div>

                         <div className="p-6 flex-1 flex flex-col min-h-0">
                             <div className="flex-1 min-h-0 relative">
                                <h4 className="absolute top-0 left-0 text-xs font-bold text-slate-400 uppercase">Exact Match Rate Improvement</h4>
                                <div className="h-full pt-6">
                                    <GRVImpactChart />
                                </div>
                             </div>
                             <div className="mt-4 pt-4 border-t border-slate-100">
                                 <p className="text-sm text-slate-600 leading-relaxed">
                                     <span className="text-blue-600 font-bold">核心成效：</span> 结构感知验证像一个"过滤器"，强制剔除所有不符合图谱拓扑结构的逻辑形式，大幅提升了查询的可执行性。
                                 </p>
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
          </SlideLayout>
        );
      case 15:
        return (
            <SlideLayout title="LLM 驱动的检索尝试: Think-on-Graph (ToG)" subtitle="Iterative Reasoning on Knowledge Graphs" currentSlide={15} totalSlides={TOTAL_SLIDES}>
                <div className="grid md:grid-cols-2 gap-12 items-center h-full">
                    <div className="space-y-6">
                        <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
                            <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
                                <Brain className="w-6 h-6" />
                                Think-on-Graph (ToG)
                            </h3>
                            <p className="text-purple-800/80 mb-6 text-sm leading-relaxed">
                                为了利用 LLM 的推理能力进行检索，ToG 提出让 LLM 作为一个 <strong>Agent</strong> 在知识图谱上行走。它通过迭代的方式：
                                <br/>1. 观察当前节点
                                <br/>2. 推理下一步方向
                                <br/>3. 选择最有可能包含答案的邻居节点进行跳转
                            </p>
                        </div>
                        
                        <div className="space-y-4">
                            <h4 className="font-bold text-gray-800 text-lg">致命缺陷 (Fatal Flaws)</h4>
                            <div className="flex gap-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                                    <Clock className="w-5 h-5 text-red-600" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-gray-800 text-sm">极高的延迟 (High Latency)</h5>
                                    <p className="text-xs text-gray-500">每走一步都需要调用一次 LLM 进行推理。多跳查询可能需要数秒甚至数分钟。</p>
                                </div>
                            </div>

                            <div className="flex gap-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center shrink-0">
                                    <Coins className="w-5 h-5 text-yellow-600" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-gray-800 text-sm">昂贵的成本 (Expensive)</h5>
                                    <p className="text-xs text-gray-500">大量的中间推理步骤消耗了海量的 Token，使得大规模应用变得不经济。</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-full flex items-center justify-center">
                        <ToGDiagram />
                    </div>
                </div>
            </SlideLayout>
        );
      case 16:
        return (
           <SlideLayout title="GNN RAG" subtitle="识别关键实体 → 最短路径 → 作为 LLM 上下文" currentSlide={16} totalSlides={TOTAL_SLIDES}>
               <div className="flex flex-col h-full gap-8">
                   <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
                       <div className="flex items-start gap-3">
                           <MessageSquare className="w-5 h-5 text-blue-600" />
                           <div>
                               <h4 className="font-bold text-slate-800 text-sm">问题</h4>
                               <p className="text-sm text-slate-700">Which language do Jamaican people speak?（牙买加人说什么语言？）</p>
                           </div>
                       </div>
                   </div>

                   <div className="flex-1 min-h-0">
                        <GNNForwardProcessDiagram />
                   </div>

                   <div className="grid grid-cols-3 gap-4 text-center text-xs text-gray-500">
                        <div>Step 1: 识别关键实体</div>
                        <div>Step 2: 最短路径检索</div>
                        <div>Step 3: 路径作为 LLM 上下文</div>
                   </div>
               </div>
           </SlideLayout>
        );
      case 17:
        return (
           <SlideLayout title="最后的边界：如何从机制上保证推理的忠实性？" subtitle="Graph-Constrained Reasoning (GCR)" currentSlide={17} totalSlides={TOTAL_SLIDES}>
              <div className="grid md:grid-cols-2 gap-12 items-center h-full">
                  <div className="space-y-6">
                      <div className="bg-white p-6 rounded-2xl border border-gray-100">
                          <h3 className="text-xl font-bold text-gray-900 mb-3">核心矛盾</h3>
                          <p className="text-sm text-gray-700 leading-relaxed">
                              到目前为止，方法大多在<strong>引导</strong>或<strong>优化</strong>LLM的输出，但无法从根本上<strong>约束</strong>它。LLM在解码生成token时本质上仍然自由，因此幻觉风险始终存在。
                          </p>
                          <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 text-blue-900 text-sm">
                              我们需要的不是更好的“建议”，而是<strong>不可违背的“规则”</strong>——这引出了 GCR（Graph-Constrained Reasoning）。
                          </div>
                      </div>
                      <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                          <h4 className="font-bold text-emerald-900 mb-2">GCR 机制</h4>
                          <ul className="text-sm text-emerald-800 space-y-2">
                              <li>构建 KG-Trie：编码所有合法的图谱关系路径</li>
                              <li>约束解码：不符合 KG 的 Token 在生成时被直接屏蔽</li>
                              <li>目标：结构层面实现 100% 忠实推理</li>
                          </ul>
                      </div>
                  </div>
                  <div className="flex flex-col gap-6">
                      <ErrorDistributionPie />
                  </div>
              </div>
           </SlideLayout>
        );
      case 18:
        return (
           <SlideLayout title="GCR 方法：Graph-Constrained Decoding 动画演示" subtitle="从 KG 路径到约束解码" currentSlide={18} totalSlides={TOTAL_SLIDES}>
              <div className="h-full">
                <GCRDecodingDiagram />
              </div>
           </SlideLayout>
        );
      default:
        return <Hero onStart={() => setCurrentSlide(2)} />;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-50 overflow-hidden">
      <Header />
      
      {/* Main Slide Viewport */}
      <main className="flex-grow relative w-full h-full overflow-hidden">
        {renderSlideContent()}
      </main>

      {/* Navigation Controls */}
      <div className="fixed bottom-6 right-6 flex gap-2 z-50">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 1}
          className="p-3 bg-white/90 backdrop-blur border border-gray-200 rounded-full shadow-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <div className="flex items-center justify-center px-4 bg-white/90 backdrop-blur border border-gray-200 rounded-full shadow-lg font-mono font-bold text-gray-600">
          {currentSlide} / {TOTAL_SLIDES}
        </div>
        <button 
          onClick={nextSlide}
          disabled={currentSlide === TOTAL_SLIDES}
          className="p-3 bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-white"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

       {/* Mobile Notice */}
       <div className="fixed bottom-6 left-6 md:hidden z-40 bg-black/70 text-white px-4 py-2 rounded-full text-xs">
          建议横屏或在桌面端查看以获得最佳演示效果
       </div>
    </div>
  );
}

export default App;
