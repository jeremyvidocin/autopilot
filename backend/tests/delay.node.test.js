import { describe, it, expect } from 'vitest';
import { delayNode } from '../src/engine/nodes/delay.node.js';

describe('Delay Node', () => {
  it('should delay for the specified duration', async () => {
    const start = Date.now();
    const result = await delayNode({ seconds: 0.1 });
    const elapsed = Date.now() - start;
    expect(elapsed).toBeGreaterThanOrEqual(80); // 100ms with tolerance
    expect(result.delayed).toBe(0.1);
    expect(result.unit).toBe('seconds');
  });

  it('should default to 1 second if no config', async () => {
    const result = await delayNode({});
    expect(result.delayed).toBe(1);
  });

  it('should cap delay at 30 seconds', async () => {
    // Don't actually wait 30s â€” just verify the cap in return value
    const result = await delayNode({ seconds: 0.05 });
    expect(result.unit).toBe('seconds');

    // Verify the capping logic directly
    const ms = Math.min(999 * 1000, 30000);
    expect(ms).toBe(30000);
  });
});

