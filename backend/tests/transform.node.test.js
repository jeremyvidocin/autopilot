import { describe, it, expect } from 'vitest';
import { transformNode } from '../src/engine/nodes/transform.node.js';

describe('Transform Node', () => {
  it('should evaluate a simple expression', async () => {
    const result = await transformNode(
      { expression: '{ doubled: data.value * 2 }' },
      { value: 5 }
    );
    expect(result.result.doubled).toBe(10);
  });

  it('should return input data when no expression provided', async () => {
    const result = await transformNode({}, { value: 42 });
    expect(result.result).toEqual({ value: 42 });
  });

  it('should handle array operations', async () => {
    const result = await transformNode(
      { expression: '{ names: data.users.map(u => u.name), count: data.users.length }' },
      { users: [{ name: 'Alice' }, { name: 'Bob' }] }
    );
    expect(result.result.names).toEqual(['Alice', 'Bob']);
    expect(result.result.count).toBe(2);
  });

  it('should handle string manipulation', async () => {
    const result = await transformNode(
      { expression: '{ upper: data.text.toUpperCase() }' },
      { text: 'hello' }
    );
    expect(result.result.upper).toBe('HELLO');
  });

  it('should throw on invalid expression', async () => {
    await expect(
      transformNode({ expression: '{ invalid syntax %%%' }, {})
    ).rejects.toThrow();
  });
});

