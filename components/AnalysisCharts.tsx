import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LabelList } from 'recharts';
import { ERROR_DISTRIBUTION_DATA, PERFORMANCE_DATA } from '../constants';

const AnalysisCharts: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-center">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Pie Chart: Error Source */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2 w-full text-left">生成错误的根源</h3>
            <p className="text-sm text-gray-500 mb-8 w-full text-left">无约束生成中的错误分布 (RoG Baseline)</p>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ERROR_DISTRIBUTION_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {ERROR_DISTRIBUTION_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} strokeWidth={0} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 text-center bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm font-medium">
                结论：超过 33% 的错误源于模型幻觉
            </div>
          </div>

          {/* Bar Chart: Improvement */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2 w-full text-left">精细化生成的威力</h3>
            <p className="text-sm text-gray-500 mb-8 w-full text-left">CompKBQA 对比 ChatKBQA 的错误率改善</p>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={PERFORMANCE_DATA}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 14, fontWeight: 600}} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                  <Legend />
                  <Bar dataKey="entityError" name="实体错误率 (相对)" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={20} />
                  <Bar dataKey="relationError" name="关系错误率 (相对)" fill="#f97316" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
             <div className="mt-6 text-center bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium">
                结论：分解与验证显著降低了逻辑错误
            </div>
          </div>
        </div>
    </div>
  );
};

export const CompKBQAImpactChart = () => {
    const data = [
        { name: '实体错误 (Entity)', ChatKBQA: 364, CompKBQA: 232, improvement: '-36.3%' },
        { name: '关系错误 (Relation)', ChatKBQA: 528, CompKBQA: 451, improvement: '-14.6%' },
        { name: '骨架错误 (Skeleton)', ChatKBQA: 276, CompKBQA: 262, improvement: '-5.1%' },
    ];

    return (
        <div className="w-full h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    layout="vertical"
                    margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                    barGap={4}
                >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={110} tick={{fontSize: 11, fontWeight: 600, fill: '#64748b'}} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Legend wrapperStyle={{fontSize: '12px', paddingTop: '10px'}}/>
                    <Bar dataKey="ChatKBQA" fill="#94a3b8" radius={[0, 4, 4, 0]} barSize={12} />
                    <Bar dataKey="CompKBQA" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={12}>
                        <LabelList dataKey="improvement" position="right" fill="#4f46e5" fontSize={10} fontWeight="bold" />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export const GRVImpactChart = () => {
    const data = [
        { name: 'WebQSP EMR', ChatKBQA: 59.4, GRV: 66.99, gain: '+7.59%' },
        { name: 'CWQ EMR', ChatKBQA: 46.6, GRV: 60.0, gain: '+13.4%' },
    ];

    return (
        <div className="w-full h-[220px]">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    barGap={8}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 600, fill: '#64748b'}} />
                    <YAxis hide domain={[0, 80]}/>
                    <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Legend wrapperStyle={{fontSize: '12px'}}/>
                    <Bar dataKey="ChatKBQA" name="ChatKBQA (Baseline)" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={40} />
                    <Bar dataKey="GRV" name="GRV-KBQA (Ours)" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={40}>
                         <LabelList dataKey="gain" position="top" fill="#2563eb" fontSize={12} fontWeight="bold" />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default AnalysisCharts;