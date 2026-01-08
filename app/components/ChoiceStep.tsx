'use client';

import { Button } from './Button';
import { COPY } from '../lib/copy';
import type { CommitmentMode } from '../lib/types';

interface ChoiceStepProps {
  onChoice: (mode: CommitmentMode) => void;
}

export function ChoiceStep({ onChoice }: ChoiceStepProps) {
  return (
    <div className="animate-fade-in opacity-0 space-y-8">
      <h2 className="text-2xl md:text-3xl font-bold text-center">
        {COPY.choiceQuestion}
      </h2>
      
      <div className="space-y-4">
        <Button 
          onClick={() => onChoice(null)} 
          fullWidth 
          variant="destructive"
          className="text-left justify-start"
        >
          {COPY.choices.lookAway}
        </Button>
        
        <Button 
          onClick={() => onChoice('normal')} 
          fullWidth 
          variant="secondary"
          className="text-left justify-start"
        >
          {COPY.choices.conversation}
        </Button>
        
        <Button 
          onClick={() => onChoice('hard')} 
          fullWidth 
          variant="primary"
          className="text-left justify-start"
        >
          {COPY.choices.friction}
        </Button>
      </div>
    </div>
  );
}

