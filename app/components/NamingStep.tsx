'use client';

import type { Tension } from '../lib/types';
import { Button } from './Button';
import { Card, CardTitle, CardText } from './Card';

interface NamingStepProps {
  tension: Tension;
  onContinue: () => void;
}

export function NamingStep({ tension, onContinue }: NamingStepProps) {
  return (
    <div className="space-y-8">
      <Card>
        <div className="space-y-6">
          <CardTitle className="text-gray-500 text-lg font-normal uppercase tracking-wider">
            {tension.name}
          </CardTitle>
          <CardText className="text-2xl md:text-3xl font-bold">
            {tension.mirror}
          </CardText>
        </div>
      </Card>
      
      <Button onClick={onContinue} fullWidth variant="secondary">
        Verder
      </Button>
    </div>
  );
}

