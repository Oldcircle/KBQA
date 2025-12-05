import React from 'react';
import { TIMELINE_DATA } from '../constants';
import * as Icons from 'lucide-react';

// Dynamic Icon component
const IconComponent = ({ name, className }: { name: string; className?: string }) => {
  // @ts-ignore
  const Icon = Icons[name] || Icons.HelpCircle;
  return <Icon className={className} />;
};

const EvolutionTimeline: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {TIMELINE_DATA.map((item, index) => (
              <div 
                key={item.id}
                className="relative bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1 flex flex-col items-center text-center group"
              >
                {index < TIMELINE_DATA.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-6 w-8 h-0.5 bg-gray-200 z-0"></div>
                )}
                
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-4 shadow-md ${item.color} relative z-10`}>
                   <IconComponent name={item.icon} className="w-7 h-7" />
                </div>
                
                <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                <p className="text-xs text-gray-500 font-mono mb-3">{item.subtitle}</p>
                
                <div className="w-full h-px bg-gray-100 my-3"></div>
                
                <ul className="text-xs text-gray-600 space-y-2 text-left w-full pl-2">
                    {item.tags.map(t => (
                        <li key={t} className="list-disc">{t}</li>
                    ))}
                </ul>
              </div>
            ))}
        </div>
        
        <div className="mt-12 p-6 bg-slate-100 rounded-xl border border-slate-200 text-center">
            <p className="text-slate-600 text-lg">
                从简单的 <strong>Traditional</strong> 检索，到 <strong>ChatKBQA</strong> 的生成式革命，再到 <strong>GCR</strong> 的结构化约束。<br/>
                我们正在见证 AI 从“自由联想”向“严谨推理”的蜕变。
            </p>
        </div>
    </div>
  );
};

export default EvolutionTimeline;