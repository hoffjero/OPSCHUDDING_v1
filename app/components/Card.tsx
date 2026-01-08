'use client';

import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  animate?: boolean;
}

export function Card({ children, className = '', animate = true }: CardProps) {
  const baseStyles = 'border-2 border-black bg-white p-8 md:p-12';
  const animationStyles = animate ? 'animate-fade-in opacity-0' : '';
  
  return (
    <div className={`${baseStyles} ${animationStyles} ${className}`}>
      {children}
    </div>
  );
}

interface CardTitleProps {
  children: ReactNode;
  className?: string;
}

export function CardTitle({ children, className = '' }: CardTitleProps) {
  return (
    <h2 className={`text-xl md:text-2xl font-bold leading-tight mb-4 ${className}`}>
      {children}
    </h2>
  );
}

interface CardTextProps {
  children: ReactNode;
  className?: string;
  muted?: boolean;
}

export function CardText({ children, className = '', muted = false }: CardTextProps) {
  const colorStyles = muted ? 'text-gray-500' : 'text-black';
  
  return (
    <p className={`text-lg md:text-xl leading-relaxed ${colorStyles} ${className}`}>
      {children}
    </p>
  );
}

