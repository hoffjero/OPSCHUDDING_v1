// Core content types

export interface Tension {
  id: string;
  name: string;
  mirror: string;
  keywords: string[];
  patterns: string[];
}

export interface Intervention {
  id: string;
  tensionId: string;
  mode: 'normal' | 'hard';
  type: 'question' | 'decision' | 'agreement';
  text: string;
}

// Rules engine types

export interface TensionMatch {
  tension: Tension;
  score: number;
  matchedKeywords: string[];
  matchedPatterns: string[];
}

// App state types

export type Step = 
  | 'input' 
  | 'disruption' 
  | 'naming' 
  | 'choice' 
  | 'instrument' 
  | 'cta' 
  | 'end';

export type CommitmentMode = 'normal' | 'hard' | null;

export interface AppState {
  currentStep: Step;
  userInput: string;
  matchedTension: Tension | null;
  disruption: string | null;
  chosenMode: CommitmentMode;
  intervention: Intervention | null;
}

// Action types for state management

export type AppAction =
  | { type: 'SUBMIT_INPUT'; payload: string }
  | { type: 'SET_DISRUPTION'; payload: string }
  | { type: 'SET_TENSION'; payload: Tension }
  | { type: 'ADVANCE_TO_CHOICE' }
  | { type: 'CHOOSE_COMMITMENT'; payload: CommitmentMode }
  | { type: 'SET_INTERVENTION'; payload: Intervention }
  | { type: 'ADVANCE_TO_CTA' }
  | { type: 'LOOK_AWAY' }
  | { type: 'RESET' };

