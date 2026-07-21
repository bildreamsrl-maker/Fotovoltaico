import React from 'react';

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  quote: string;
  rating: number;
  avatarUrl?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FeatureProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}
