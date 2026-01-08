'use client';

import type { Intervention } from '../lib/types';
import { Button } from './Button';
import { Card, CardText } from './Card';
import { COPY } from '../lib/copy';

interface InstrumentStepProps {
  intervention: Intervention;
  onContinue: () => void;
}

export function InstrumentStep({ intervention, onContinue }: InstrumentStepProps) {
  return (
    <div className="space-y-8">
      <Card>
        <div className="space-y-8">
          <CardText className="text-2xl md:text-3xl font-bold leading-snug">
            {intervention.text}
          </CardText>
          
          <div className="pt-4 border-t border-gray-200">
            <p className="text-base text-gray-500 italic">
              {COPY.instrumentClosing}
            </p>
          </div>
        </div>
      </Card>
      
      <Button onClick={onContinue} fullWidth variant="secondary">
        Verder
      </Button>
    </div>
  );
}

