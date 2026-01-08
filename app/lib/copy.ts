// All UI text for OPSCHUDDING – De Spiegel
// Based on docs/05-COPY_DECK.md

export const COPY = {
  // Start screen
  title: 'De Spiegel',
  subtitle: 'Niet om je gelijk te geven. Om je wakker te maken.',
  prompt: 'Wat is volgens jou het probleem?',
  placeholder: 'Schrijf het zoals je het aan jezelf verkoopt.',
  submitButton: 'Spiegel het',

  // Disruption phrases (randomly selected)
  disruptions: [
    'Waarschijnlijk niet.',
    'Dit is de nette versie.',
    'Je zit om iets heen te praten.',
    'Dit klinkt logisch. Daarom is het verdacht.',
    'Je zoekt een oplossing. Je ontwijkt een keuze.',
  ],

  // Choice screen
  choiceQuestion: 'Wat doe je hiermee?',
  choices: {
    lookAway: 'Ik kijk weg.',
    conversation: 'Ik ga het gesprek aan.',
    friction: 'Ik wil dat dit schuurt.',
  },

  // Instrument closing lines
  instrumentClosing: 'Zeg dit letterlijk. Zonder uitleg.',
  instrumentNote: 'Geen context. Geen verdediging. Alleen luisteren.',

  // CTA screen
  ctaQuestion: 'Wil je dat ik dit in jouw bedrijf hardop kom zeggen?',
  ctaButton: 'Plan een gesprek',
  ctaSecondary: 'Stuur me dit',

  // End screen (look away)
  endTitle: 'Je weet wat je ontwijkt.',
  endSubtitle: 'Tot zover.',

  // Reset
  resetButton: 'Opnieuw',

  // Stepper labels (optional, for accessibility)
  steps: {
    input: 'Invoer',
    disruption: 'Ontregeling',
    naming: 'Benoeming',
    choice: 'Keuze',
    instrument: 'Instrument',
    cta: 'Contact',
  },
} as const;

// Type for accessing copy safely
export type CopyKey = keyof typeof COPY;

