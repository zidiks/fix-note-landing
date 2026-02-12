import React from 'react';
import { clsx } from 'clsx';

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div
      className={clsx(
        'glass-card p-6',
        hover && 'transition-transform duration-300 hover:scale-105',
        className
      )}
    >
      {children}
    </div>
  );
}
