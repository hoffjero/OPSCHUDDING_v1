'use client';

import type { Step } from '../lib/types';

interface StepperProps {
  currentStep: Step;
  className?: string;
}

const STEPS: Step[] = ['input', 'disruption', 'naming', 'choice', 'instrument', 'cta'];

export function Stepper({ currentStep, className = '' }: StepperProps) {
  const currentIndex = STEPS.indexOf(currentStep);
  
  // Don't show stepper on end state
  if (currentStep === 'end') {
    return null;
  }
  
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={STEPS.length}>
      {STEPS.map((step, index) => {
        const isActive = index === currentIndex;
        const isCompleted = index < currentIndex;
        
        return (
          <div
            key={step}
            className={`
              w-2 h-2 rounded-full transition-all duration-300
              ${isActive ? 'bg-black w-6' : ''}
              ${isCompleted ? 'bg-black' : ''}
              ${!isActive && !isCompleted ? 'bg-gray-300' : ''}
            `}
            aria-label={`Stap ${index + 1}${isActive ? ' (huidige stap)' : ''}${isCompleted ? ' (voltooid)' : ''}`}
          />
        );
      })}
    </div>
  );
}

