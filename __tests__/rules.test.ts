/**
 * Unit tests for the rules engine
 * Run with: npm test
 */

import {
  analyzeInput,
  matchTension,
  pickIntervention,
  pickDisruption,
  getAllTensions,
  getAllInterventions,
} from '../app/lib/rules';

describe('analyzeInput', () => {
  it('should return scored tension matches', () => {
    const matches = analyzeInput('we hebben te weinig tijd voor alles');
    
    expect(matches).toBeInstanceOf(Array);
    expect(matches.length).toBeGreaterThan(0);
    expect(matches[0]).toHaveProperty('tension');
    expect(matches[0]).toHaveProperty('score');
    expect(matches[0]).toHaveProperty('matchedKeywords');
    expect(matches[0]).toHaveProperty('matchedPatterns');
  });

  it('should sort matches by score descending', () => {
    const matches = analyzeInput('druk chaos tijd prioriteiten');
    
    for (let i = 1; i < matches.length; i++) {
      expect(matches[i - 1].score).toBeGreaterThanOrEqual(matches[i].score);
    }
  });

  it('should match keywords correctly', () => {
    const matches = analyzeInput('het team werkt op eilandjes');
    const leadershipMatch = matches.find((m) => m.tension.id === 'leadership_silence');
    
    expect(leadershipMatch).toBeDefined();
    expect(leadershipMatch!.matchedKeywords).toContain('eilandjes');
  });

  it('should match patterns correctly', () => {
    const matches = analyzeInput('ik kom er niet aan toe, het komt niet toe');
    const avoidanceMatch = matches.find((m) => m.tension.id === 'avoidance');
    
    expect(avoidanceMatch).toBeDefined();
    expect(avoidanceMatch!.matchedPatterns).toContain('komt niet toe');
  });
});

describe('matchTension', () => {
  it('should return avoidance for time/chaos related input', () => {
    const tension = matchTension('we hebben geen tijd, te veel brandjes blussen');
    
    expect(tension.id).toBe('avoidance');
  });

  it('should return leadership_silence for team/culture issues', () => {
    const tension = matchTension('mijn mensen doen het niet goed, ze moeten veranderen');
    
    expect(tension.id).toBe('leadership_silence');
  });

  it('should return decision_poverty for strategy/focus issues', () => {
    const tension = matchTension('we twijfelen over de strategie en kunnen niet kiezen');
    
    expect(tension.id).toBe('decision_poverty');
  });

  it('should return responsibility_shift for accountability issues', () => {
    const tension = matchTension('als zij nou eens hun eigenaarschap zouden pakken');
    
    expect(tension.id).toBe('responsibility_shift');
  });

  it('should return team_theater for workshop/alignment issues', () => {
    const tension = matchTension('we hebben al veel workshops gedaan maar iedereen vindt iets anders');
    
    expect(tension.id).toBe('team_theater');
  });

  it('should return growth_as_excuse for sales/growth focus', () => {
    const tension = matchTension('we moeten groeien naar meer omzet en meer leads');
    
    expect(tension.id).toBe('growth_as_excuse');
  });

  it('should return conflict_denial for friction/tension issues', () => {
    const tension = matchTension('er is wat frictie en irritatie maar we praten langs elkaar heen');
    
    expect(tension.id).toBe('conflict_denial');
  });

  it('should return unclear_value for positioning issues', () => {
    const tension = matchTension('we doen veel verschillende dingen voor iedereen');
    
    expect(tension.id).toBe('unclear_value');
  });

  it('should fallback to avoidance for unrecognized input', () => {
    const tension = matchTension('xyz random gibberish');
    
    expect(tension.id).toBe('avoidance');
  });
});

describe('pickIntervention', () => {
  it('should return an intervention for valid tension and mode', () => {
    const intervention = pickIntervention('avoidance', 'normal');
    
    expect(intervention).toBeDefined();
    expect(intervention.tensionId).toBe('avoidance');
    expect(intervention.mode).toBe('normal');
  });

  it('should return different interventions for normal vs hard mode', () => {
    const normalIntervention = pickIntervention('avoidance', 'normal');
    const hardIntervention = pickIntervention('avoidance', 'hard');
    
    expect(normalIntervention.id).not.toBe(hardIntervention.id);
  });

  it('should have intervention for all tensions in normal mode', () => {
    const tensions = getAllTensions();
    
    for (const tension of tensions) {
      const intervention = pickIntervention(tension.id, 'normal');
      expect(intervention).toBeDefined();
      expect(intervention.text).toBeTruthy();
    }
  });

  it('should have intervention for all tensions in hard mode', () => {
    const tensions = getAllTensions();
    
    for (const tension of tensions) {
      const intervention = pickIntervention(tension.id, 'hard');
      expect(intervention).toBeDefined();
      expect(intervention.text).toBeTruthy();
    }
  });
});

describe('pickDisruption', () => {
  it('should return a non-empty string', () => {
    const disruption = pickDisruption();
    
    expect(typeof disruption).toBe('string');
    expect(disruption.length).toBeGreaterThan(0);
  });

  it('should return different disruptions on multiple calls (probabilistic)', () => {
    const disruptions = new Set<string>();
    
    // Run multiple times to get variety
    for (let i = 0; i < 20; i++) {
      disruptions.add(pickDisruption());
    }
    
    // Should have at least 2 different disruptions
    expect(disruptions.size).toBeGreaterThan(1);
  });
});

describe('getAllTensions', () => {
  it('should return at least 8 tensions', () => {
    const tensions = getAllTensions();
    
    expect(tensions.length).toBeGreaterThanOrEqual(8);
  });

  it('should have required properties on each tension', () => {
    const tensions = getAllTensions();
    
    for (const tension of tensions) {
      expect(tension).toHaveProperty('id');
      expect(tension).toHaveProperty('name');
      expect(tension).toHaveProperty('mirror');
      expect(tension).toHaveProperty('keywords');
      expect(tension).toHaveProperty('patterns');
      expect(Array.isArray(tension.keywords)).toBe(true);
      expect(Array.isArray(tension.patterns)).toBe(true);
    }
  });
});

describe('getAllInterventions', () => {
  it('should return at least 16 interventions', () => {
    const interventions = getAllInterventions();
    
    expect(interventions.length).toBeGreaterThanOrEqual(16);
  });

  it('should have required properties on each intervention', () => {
    const interventions = getAllInterventions();
    
    for (const intervention of interventions) {
      expect(intervention).toHaveProperty('id');
      expect(intervention).toHaveProperty('tensionId');
      expect(intervention).toHaveProperty('mode');
      expect(intervention).toHaveProperty('type');
      expect(intervention).toHaveProperty('text');
      expect(['normal', 'hard']).toContain(intervention.mode);
      expect(['question', 'decision', 'agreement']).toContain(intervention.type);
    }
  });
});

