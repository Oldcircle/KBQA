export interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  features: string[];
  icon: string;
  color: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum Section {
  HERO = 'hero',
  PROBLEM = 'problem',
  EVOLUTION = 'evolution',
  DATA = 'data',
  FUTURE = 'future',
  CHAT = 'chat'
}