import { describe, it, expect } from 'vitest';
import { conditionNode } from '../src/engine/nodes/condition.node.js';

describe('Condition Node', () => {
  it('should return true when field equals value', async () => {
    const result = await conditionNode(
      { field: 'status', operator: 'equals', value: '200' },
      { status: 200 }
    );
    expect(result.result).toBe(true);
    expect(result.fieldValue).toBe(200);
  });

  it('should return false when field does not equal value', async () => {
    const result = await conditionNode(
      { field: 'status', operator: 'equals', value: '200' },
      { status: 500 }
    );
    expect(result.result).toBe(false);
  });

  it('should handle not_equals operator', async () => {
    const result = await conditionNode(
      { field: 'status', operator: 'not_equals', value: '200' },
      { status: 500 }
    );
    expect(result.result).toBe(true);
  });

  it('should handle contains operator', async () => {
    const result = await conditionNode(
      { field: 'message', operator: 'contains', value: 'hello' },
      { message: 'say hello world' }
    );
    expect(result.result).toBe(true);
  });

  it('should handle greater_than operator', async () => {
    const result = await conditionNode(
      { field: 'count', operator: 'greater_than', value: '10' },
      { count: 25 }
    );
    expect(result.result).toBe(true);
  });

  it('should handle less_than operator', async () => {
    const result = await conditionNode(
      { field: 'count', operator: 'less_than', value: '10' },
      { count: 5 }
    );
    expect(result.result).toBe(true);
  });

  it('should handle exists operator (true case)', async () => {
    const result = await conditionNode(
      { field: 'name', operator: 'exists' },
      { name: 'John' }
    );
    expect(result.result).toBe(true);
  });

  it('should handle exists operator (false case)', async () => {
    const result = await conditionNode(
      { field: 'name', operator: 'exists' },
      { age: 25 }
    );
    expect(result.result).toBe(false);
  });

  it('should handle is_empty operator', async () => {
    const result = await conditionNode(
      { field: 'value', operator: 'is_empty' },
      { value: '' }
    );
    expect(result.result).toBe(true);
  });

  it('should handle nested field paths', async () => {
    const result = await conditionNode(
      { field: 'data.user.role', operator: 'equals', value: 'admin' },
      { data: { user: { role: 'admin' } } }
    );
    expect(result.result).toBe(true);
  });
});

