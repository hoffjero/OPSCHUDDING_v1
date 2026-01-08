'use client';

import { useCallback, useState } from 'react';
import type { Step, Tension, Intervention, CommitmentMode } from './lib/types';
import { matchTension, pickIntervention, pickDisruption } from './lib/rules';
import {
  Stepper,
  InputStep,
  DisruptionStep,
  NamingStep,
  ChoiceStep,
  InstrumentStep,
  CTAStep,
  EndStep,
} from './components';

interface AppState {
  currentStep: Step;
  userInput: string;
  disruption: string | null;
  matchedTension: Tension | null;
  chosenMode: CommitmentMode;
  intervention: Intervention | null;
}

const initialState: AppState = {
  currentStep: 'input',
  userInput: '',
  disruption: null,
  matchedTension: null,
  chosenMode: null,
  intervention: null,
};

export default function Home() {
  const [state, setState] = useState<AppState>(initialState);

  // Handle input submission
  const handleInputSubmit = useCallback((input: string) => {
    const disruption = pickDisruption();
    const tension = matchTension(input);
    
    setState((prev) => ({
      ...prev,
      userInput: input,
      disruption,
      matchedTension: tension,
      currentStep: 'disruption',
    }));
  }, []);

  // Handle disruption complete (auto-advances)
  const handleDisruptionComplete = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: 'naming',
    }));
  }, []);

  // Handle continue from naming to choice
  const handleNamingContinue = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: 'choice',
    }));
  }, []);

  // Handle commitment choice
  const handleChoice = useCallback((mode: CommitmentMode) => {
    if (mode === null) {
      // User chose "Ik kijk weg"
      setState((prev) => ({
        ...prev,
        chosenMode: null,
        currentStep: 'end',
      }));
    } else {
      // User chose to engage
      const intervention = state.matchedTension
        ? pickIntervention(state.matchedTension.id, mode)
        : null;
      
      setState((prev) => ({
        ...prev,
        chosenMode: mode,
        intervention,
        currentStep: 'instrument',
      }));
    }
  }, [state.matchedTension]);

  // Handle continue from instrument to CTA
  const handleInstrumentContinue = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: 'cta',
    }));
  }, []);

  // Handle reset
  const handleReset = useCallback(() => {
    setState(initialState);
  }, []);

  // Render current step
  const renderStep = () => {
    switch (state.currentStep) {
      case 'input':
        return <InputStep onSubmit={handleInputSubmit} />;
      
      case 'disruption':
        return (
          <DisruptionStep
            disruption={state.disruption || ''}
            onComplete={handleDisruptionComplete}
          />
        );
      
      case 'naming':
        if (!state.matchedTension) return null;
        return (
          <NamingStep
            tension={state.matchedTension}
            onContinue={handleNamingContinue}
          />
        );
      
      case 'choice':
        return <ChoiceStep onChoice={handleChoice} />;
      
      case 'instrument':
        if (!state.intervention) return null;
        return (
          <InstrumentStep
            intervention={state.intervention}
            onContinue={handleInstrumentContinue}
          />
        );
      
      case 'cta':
        return <CTAStep onReset={handleReset} />;
      
      case 'end':
        return <EndStep onReset={handleReset} />;
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-2xl mx-auto px-6 py-16 md:py-24">
        {/* Stepper - only show during flow, not on input or end */}
        {state.currentStep !== 'input' && state.currentStep !== 'end' && (
          <div className="mb-12">
            <Stepper currentStep={state.currentStep} />
          </div>
        )}
        
        {/* Current step content */}
        {renderStep()}
      </main>
    </div>
  );
}
