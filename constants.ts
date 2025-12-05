import { TimelineItem } from './types';

export const SYSTEM_INSTRUCTION = `
You are an expert AI assistant specialized in the field of KBQA (Knowledge Base Question Answering).
You have been provided with context from a technical presentation titled "Seeking Trustworthy Reasoning for AI on Knowledge Graphs".
Your knowledge base covers the following evolution of technologies:

1. **Traditional Methods (Retrieve-then-Generate):** Low efficiency, error propagation.
2. **ChatKBQA (Generate-then-Retrieve):** Inverts the paradigm. Generates a logical form skeleton first, then retrieves entities. Improves structure but suffers from "KG-Agnostic" generation (hallucinating relations).
3. **RGR-KBQA (Retrieve-Generate-Retrieve):** Adds an initial retrieval step to "anchor" the generation with KG context.
4. **CompKBQA (Decomposition):** Breaks generation into Skeleton -> Entity -> Relation -> Complete. Reduces coarse-grained errors.
5. **GRV-KBQA (Structure-Aware Validation):** Prunes invalid logical paths during generation using the Knowledge Graph.
6. **GNN-RAG:** Uses a Graph Neural Network (GNN) for retrieval instead of the LLM. Solves the multi-hop reasoning bottleneck.
7. **GCR (Graph-Constrained Reasoning):** The state-of-the-art. Builds a KG-Trie and constrains the LLM decoding process token-by-token. Ensures 100% faithful reasoning (zero hallucinations regarding the graph topology).

Answer user questions in Chinese. Be professional, academic, but accessible. If asked about specific metrics (like F1 scores or error rates), refer to the data:
- CompKBQA reduced entity errors by 36.3% and relation errors by 14.6%.
- GRV-KBQA filtered 90% of incompatible candidates.
- GNN-RAG improved F1 by 8.9-15.5 points on complex multi-hop questions compared to LLM-based retrieval.
- 33% of errors in previous models were hallucinations; GCR aims for 0% structural hallucination.
`;

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 'traditional',
    title: '传统范式 (Traditional)',
    subtitle: 'Retrieve-then-Generate',
    description: '早期的KBQA方法，先检索所有可能相关的片段，再让模型生成答案。',
    tags: ['低效', '错误传播', '流程复杂'],
    features: [
      '检索效率低：需要专门模型抽取实体',
      '错误传播：检索错了，后面全错',
      '难以处理多跳复杂问题'
    ],
    icon: 'Search',
    color: 'bg-slate-500'
  },
  {
    id: 'chatkbqa',
    title: 'ChatKBQA',
    subtitle: 'Generate-then-Retrieve',
    description: '范式革命。先利用LLM生成查询的逻辑骨架（Query Skeleton），再进行无监督检索填充实体。',
    tags: ['SOTA性能', '逻辑骨架', '无监督检索'],
    features: [
      '修复了核心缺陷：不再被错误检索误导',
      '91%的样本生成了正确的骨架',
      '挑战：生成过程与知识图谱无关（KG-Agnostic），可能产生逻辑幻觉'
    ],
    icon: 'BrainCircuit',
    color: 'bg-blue-600'
  },
  {
    id: 'compkbqa',
    title: 'CompKBQA & GRV',
    subtitle: 'Decomposition & Validation',
    description: '将宏大的生成任务分解为组件（骨架、实体、关系），并引入结构感知验证。',
    tags: ['任务分解', '结构验证', '剪枝'],
    features: [
      'CompKBQA：逐步生成，降低学习难度',
      'GRV-KBQA：过滤掉与KG结构不符的组合',
      '实体错误减少 36.3%',
      '过滤 90% 不兼容候选项'
    ],
    icon: 'Layers',
    color: 'bg-indigo-600'
  },
  {
    id: 'gnnrag',
    title: 'GNN-RAG',
    subtitle: 'Graph-Native Retrieval',
    description: '为复杂推理优化的检索器。使用轻量级图神经网络(GNN)进行多跳路径探索。',
    tags: ['GNN', '多跳推理', '高效率'],
    features: [
      '专门为图结构而生',
      '多跳问题 F1 分数提升 8.9-15.5 个百分点',
      'Token 使用量减少 9 倍'
    ],
    icon: 'Share2',
    color: 'bg-violet-600'
  },
  {
    id: 'gcr',
    title: 'GCR',
    subtitle: 'Graph-Constrained Reasoning',
    description: '最后的边界。通过构建 KG-Trie 直接约束 LLM 的解码过程，实现零幻觉推理。',
    tags: ['零幻觉', '约束解码', '100%忠实'],
    features: [
      'KG-Trie 树构建：编码有效推理路径',
      '图约束解码：任何不符合KG事实的Token都会被屏蔽',
      '实现了真正意义上的可信推理'
    ],
    icon: 'ShieldCheck',
    color: 'bg-emerald-600'
  }
];

export const ERROR_DISTRIBUTION_DATA = [
  { name: '格式错误 (Format)', value: 18, fill: '#94a3b8' },
  { name: '关系错误 (Relation)', value: 15, fill: '#ea580c' },
  { name: '幻觉错误 (Hallucination)', value: 33, fill: '#ef4444' },
  { name: 'RoG方法 (Faithful)', value: 67, fill: '#1e40af' }, // Conceptual split for visualization
];

export const PERFORMANCE_DATA = [
  { name: 'ChatKBQA', entityError: 100, relationError: 100 },
  { name: 'CompKBQA', entityError: 63.7, relationError: 85.4 },
];