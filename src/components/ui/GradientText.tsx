import React from 'react';
import { clsx } from 'clsx';

export interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export function GradientText({ children, className, as: Component = 'span' }: GradientTextProps) {
  return (
    <Component className={clsx('gradient-text', className)}>
      {children}
    </Component>
  );
}
