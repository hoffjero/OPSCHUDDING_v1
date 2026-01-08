import type { Tension, Intervention, TensionMatch } from './types';
import { COPY } from './copy';

// Load JSON content - compatible with both Next.js and Jest
// eslint-disable-next-line @typescript-eslint/no-require-imports
const tensionsData = require('../../content/tensions.json');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const interventionsData = require('../../content/interventions.json');

// Type assertions for imported JSON
const tensions: Tension[] = tensionsData as Tension[];
const interventions: Intervention[] = interventionsData as Intervention[];

// Default fallback tension ID
const FALLBACK_TENSION_ID = 'avoidance';

/**
 * Normalize text for matching: lowercase, remove punctuation
 */
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:'"()\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Check if a pattern exists in the text
 */
function containsPattern(text: string, pattern: string): boolean {
  const normalizedText = normalizeText(text);
  const normalizedPattern = normalizeText(pattern);
  return normalizedText.includes(normalizedPattern);
}

/**
 * Check if a keyword exists in the text (word boundary aware)
 */
function containsKeyword(text: string, keyword: string): boolean {
  const normalizedText = normalizeText(text);
  const normalizedKeyword = normalizeText(keyword);
  
  // Check for word boundaries
  const regex = new RegExp(`\\b${normalizedKeyword}\\b`, 'i');
  return regex.test(normalizedText);
}

/**
 * Score a tension against user input
 * Keywords: 1 point each
 * Patterns: 2 points each (patterns are more specific)
 */
function scoreTension(input: string, tension: Tension): TensionMatch {
  const matchedKeywords: string[] = [];
  const matchedPatterns: string[] = [];

  // Check keywords
  for (const keyword of tension.keywords) {
    if (containsKeyword(input, keyword)) {
      matchedKeywords.push(keyword);
    }
  }

  // Check patterns
  for (const pattern of tension.patterns) {
    if (containsPattern(input, pattern)) {
      matchedPatterns.push(pattern);
    }
  }

  // Calculate score: keywords = 1pt, patterns = 2pt
  const score = matchedKeywords.length + matchedPatterns.length * 2;

  return {
    tension,
    score,
    matchedKeywords,
    matchedPatterns,
  };
}

/**
 * Analyze user input and return scored tension matches
 * Returns all tensions sorted by score (highest first)
 */
export function analyzeInput(input: string): TensionMatch[] {
  const matches = tensions.map((tension) => scoreTension(input, tension));
  
  // Sort by score descending
  return matches.sort((a, b) => b.score - a.score);
}

/**
 * Match user input to the most likely tension
 * Falls back to "Vermijding" (avoidance) if no matches
 */
export function matchTension(input: string): Tension {
  const matches = analyzeInput(input);
  
  // Return highest scoring tension if score > 0
  if (matches[0] && matches[0].score > 0) {
    return matches[0].tension;
  }
  
  // Fallback to avoidance
  const fallback = tensions.find((t) => t.id === FALLBACK_TENSION_ID);
  if (!fallback) {
    // Should never happen, but TypeScript safety
    return tensions[0];
  }
  
  return fallback;
}

/**
 * Pick an intervention based on tension and commitment mode
 */
export function pickIntervention(
  tensionId: string,
  mode: 'normal' | 'hard'
): Intervention {
  // Filter interventions by tension and mode
  const matching = interventions.filter(
    (i) => i.tensionId === tensionId && i.mode === mode
  );

  if (matching.length === 0) {
    // Fallback: try any intervention for this tension
    const tensionFallback = interventions.filter((i) => i.tensionId === tensionId);
    if (tensionFallback.length > 0) {
      return tensionFallback[0];
    }
    
    // Ultimate fallback: first intervention
    return interventions[0];
  }

  // Return first match (could randomize if multiple exist)
  return matching[0];
}

/**
 * Pick a random disruption phrase
 */
export function pickDisruption(): string {
  const { disruptions } = COPY;
  const index = Math.floor(Math.random() * disruptions.length);
  return disruptions[index];
}

/**
 * Get all tensions (for debugging/admin purposes)
 */
export function getAllTensions(): Tension[] {
  return tensions;
}

/**
 * Get all interventions (for debugging/admin purposes)
 */
export function getAllInterventions(): Intervention[] {
  return interventions;
}

/**
 * Get a specific tension by ID
 */
export function getTensionById(id: string): Tension | undefined {
  return tensions.find((t) => t.id === id);
}
