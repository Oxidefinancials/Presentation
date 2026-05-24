import type { ReactNode } from 'react';

export interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  content: ReactNode;
  background?: 'white' | 'green' | 'soft-green';
}
