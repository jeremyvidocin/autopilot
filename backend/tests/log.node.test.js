import { describe, it, expect } from 'vitest';
import { logNode } from '../src/engine/nodes/log.node.js';

describe('Log Node', () => {
  it('should resolve template variables in message', async () => {
    const result = await logNode(
      { message: 'Hello {{name}}, you have {{count}} items' },
      { name: 'Alice', count: 3 }
    );
    expect(result.message).toBe('Hello Alice, you have 3 items');
  });

  it('should use default message when none provided', async () => {
    const result = await logNode({}, { test: true });
    expect(result.message).toBe('Log entry');
  });

  it('should handle missing template variables gracefully', async () => {
    const result = await logNode(
      { message: 'Value: {{missing}}' },
      { other: 'data' }
    );
    expect(result.message).toBe('Value: ');
  });

  it('should resolve nested path variables', async () => {
    const result = await logNode(
      { message: 'Status: {{response.status}}' },
      { response: { status: 200 } }
    );
    expect(result.message).toBe('Status: 200');
  });

  it('should include timestamp and input data in output', async () => {
    const result = await logNode({ message: 'test' }, { foo: 'bar' });
    expect(result.timestamp).toBeDefined();
    expect(result.data).toEqual({ foo: 'bar' });
  });
});

