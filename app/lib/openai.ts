import type { Tension } from './types';
import { matchTension as matchTensionRules, getAllTensions } from './rules';

// Feature flag - set to true to enable AI matching
const USE_AI = process.env.NEXT_PUBLIC_USE_AI === 'true';
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

interface AnthropicResponse {
  content: Array<{
    text: string;
  }>;
}

/**
 * Build system prompt with available tensions
 */
function buildSystemPrompt(): string {
  const tensions = getAllTensions();
  const tensionList = tensions
    .map((t) => `- ${t.id}: ${t.name} (${t.mirror})`)
    .join('\n');

  return `Je bent een assistent die problemen analyseert en het onderliggende spanningsveld identificeert.

Beschikbare spanningsvelden:
${tensionList}

Regels:
1. Analyseer de gebruikersinput
2. Kies PRECIES ÉÉN spanningsveld dat het beste past
3. Antwoord ALLEEN met de tension ID (bijv. "avoidance", "leadership_silence", etc.)
4. Geen uitleg, geen andere tekst. Alleen de ID.
5. Bij twijfel, kies "avoidance"`;
}

/**
 * Match tension using OpenAI API
 */
async function matchTensionWithAI(input: string): Promise<Tension | null> {
  if (!ANTHROPIC_API_KEY) {
    console.warn('Anthropic API key not configured, falling back to rules engine');
    return null;
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-opus-4-5-20251101',
        max_tokens: 50,
        temperature: 0.3,
        system: buildSystemPrompt(),
        messages: [
          { role: 'user', content: input },
        ],
      }),
    });

    if (!response.ok) {
      console.error('Anthropic API error:', response.status);
      return null;
    }

    const data: AnthropicResponse = await response.json();
    const tensionId = data.content[0]?.text?.trim().toLowerCase();

    if (!tensionId) {
      return null;
    }

    // Find matching tension
    const tensions = getAllTensions();
    return tensions.find((t) => t.id === tensionId) || null;
  } catch (error) {
    console.error('Anthropic API error:', error);
    return null;
  }
}

/**
 * Match tension - uses AI if enabled and available, otherwise rules engine
 */
export async function matchTensionSmart(input: string): Promise<Tension> {
  // If AI is disabled, use rules engine
  if (!USE_AI) {
    return matchTensionRules(input);
  }

  // Try AI first
  const aiResult = await matchTensionWithAI(input);
  
  if (aiResult) {
    return aiResult;
  }

  // Fallback to rules engine
  return matchTensionRules(input);
}

/**
 * Check if AI mode is enabled
 */
export function isAIEnabled(): boolean {
  return USE_AI && !!ANTHROPIC_API_KEY;
}

