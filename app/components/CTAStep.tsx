'use client';

import { Button } from './Button';
import { COPY } from '../lib/copy';

interface CTAStepProps {
  onReset: () => void;
}

export function CTAStep({ onReset }: CTAStepProps) {
  return (
    <div className="animate-fade-in opacity-0 space-y-12 text-center">
      <div className="space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold">
          {COPY.ctaQuestion}
        </h2>
      </div>
      
      <div className="space-y-4">
        <a
          href="mailto:info@opschudding.nl?subject=Gesprek plannen"
          className="block w-full px-6 py-4 text-base font-medium bg-black text-white hover:bg-gray-900 transition-colors duration-150"
        >
          {COPY.ctaButton}
        </a>
        
        <Button onClick={onReset} fullWidth variant="secondary">
          {COPY.resetButton}
        </Button>
      </div>
    </div>
  );
}

