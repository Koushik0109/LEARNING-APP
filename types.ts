import React from 'react';

export enum Page {
  DASHBOARD = 'Dashboard',
  AI_MENTOR = 'AI Mentor',
  STEM_GAMES = 'STEM Games',
  BRAIN_GYM = 'Brain Gym',
  FOCUS_ZONE = 'Focus Zone',
  STORE = 'Store',
}

export interface NavItem {
  name: Page;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface MemoryCard {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface MusicTrack {
  id: number;
  title: string;
  artist: string;
  url: string;
}

export interface StoreItem {
  id: number;
  name: string;
  description: string;
  price: number;
  icon: string;
}

export interface ProbabilityStage {
  title: string;
  explanation: string;
  question: string;
  interaction: React.ReactNode;
  validate: (answer: string) => boolean;
  answerHint: string;
}
