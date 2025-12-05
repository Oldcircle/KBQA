import React from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

const ProblemSection: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-center">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* The Promise */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 border border-green-100 flex flex-col h-full shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">The Promise (机遇)</h3>
            </div>
            <p className="text-gray-700 mb-auto leading-relaxed text-lg">
              KBQA 的终极目标是让用户通过<strong>自然语言</strong>与海量<strong>结构化知识</strong>进行无缝交互。
              LLM 强大的语义理解能力为此带来了前所未有的可能。
            </p>
            <div className="mt-8 flex items-center justify-between text-sm font-medium text-gray-500 bg-white/80 p-4 rounded-xl backdrop-blur-sm border border-green-100">
              <span>用户问题</span>
              <ArrowRight className="w-4 h-4 text-green-400" />
              <span>LLM 解析</span>
              <ArrowRight className="w-4 h-4 text-green-400" />
              <span>精准答案</span>
            </div>
          </div>

          {/* The Peril */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl p-8 border border-red-100 flex flex-col h-full shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">The Peril (核心陷阱)</h3>
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed text-lg">
              核心问题在于<strong>推理幻觉 (Reasoning Hallucination)</strong>。LLM 在预训练中形成的“世界知识”可能与具体的知识图谱 (KG) 事实存在偏差。
            </p>
            <div className="bg-white/80 p-6 rounded-xl border border-red-100 backdrop-blur-sm">
              <ul className="space-y-3 text-red-900/80 font-medium">
                <li className="flex gap-3 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> 生成 KG 中不存在的实体
                </li>
                <li className="flex gap-3 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> 臆造错误的关系链路
                </li>
                <li className="flex gap-3 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> 看似逻辑通顺，实则事实谬误
                </li>
              </ul>
            </div>
          </div>
        </div>
    </div>
  );
};

export default ProblemSection;