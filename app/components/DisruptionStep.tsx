'use client';

import { useEffect } from 'react';

interface DisruptionStepProps {
  disruption: string;
  onComplete: () => void;
}

export function DisruptionStep({ disruption, onComplete }: DisruptionStepProps) {
  // Auto-advance after pause
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000); // 2 second pause for ritual feel
    
    return () => clearTimeout(timer);
  }, [onComplete]);
  
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <p className="text-3xl md:text-5xl font-bold text-center animate-fade-in-slow opacity-0">
        {disruption}
      </p>
    </div>
  );
}

