'use client';

import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'article';
}

/**
 * Semantic section wrapper that keeps SSR HTML fully visible (opacity: 1)
 * for search crawlers and zero Cumulative Layout Shift.
 */
export default function Reveal({ children, className, as: Tag = 'div' }: RevealProps) {
  return <Tag className={className}>{children}</Tag>;
}
