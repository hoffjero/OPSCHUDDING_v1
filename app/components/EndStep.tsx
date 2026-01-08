'use client';

import { Button } from './Button';
import { COPY } from '../lib/copy';

interface EndStepProps {
  onReset: () => void;
}

export function EndStep({ onReset }: EndStepProps) {
  return (
    <div className="animate-fade-in opacity-0 flex flex-col items-center justify-center min-h-[50vh] text-center space-y-8">
      <div className="space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold">
          {COPY.endTitle}
        </h2>
        <p className="text-lg text-gray-500">
          {COPY.endSubtitle}
        </p>
      </div>
      
      <Button onClick={onReset} variant="secondary">
        {COPY.resetButton}
      </Button>
    </div>
  );
}

