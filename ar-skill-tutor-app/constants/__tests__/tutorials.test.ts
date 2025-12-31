import { FIX_LEAKY_FAUCET_TUTORIAL } from '../constants/tutorials';

describe('Tutorials Constants', () => {
  it('should define FIX_LEAKY_FAUCET_TUTORIAL', () => {
    expect(FIX_LEAKY_FAUCET_TUTORIAL).toBeDefined();
    expect(FIX_LEAKY_FAUCET_TUTORIAL.id).toBe('fix-leaky-faucet');
    expect(FIX_LEAKY_FAUCET_TUTORIAL.steps.length).toBeGreaterThan(0);
  });
});
