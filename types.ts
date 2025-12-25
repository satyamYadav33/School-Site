import React from 'react';

export interface NavItem {
  label: string;
  id: string;
}

export interface Stat {
  label: string;
  value: string;
  icon: React.ReactNode;
}

export interface Feature {
  title: string;
  description: string;
  image: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}