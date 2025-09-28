
import type React from 'react';

export interface Task {
  id: number;
  title: string;
  description: string;
  reward: number;
}

export interface Message {
  id: number;
  sender: 'user' | 'bot';
  content: React.ReactNode;
  timestamp: string;
}
