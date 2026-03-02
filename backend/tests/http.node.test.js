import { describe, it, expect, vi } from 'vitest';
import { httpNode } from '../src/engine/nodes/http.node.js';

describe('HTTP Node', () => {
  it('should make a GET request and return status + data', async () => {
    // Mock global fetch
    const mockData = { id: 1, title: 'Test' };
    global.fetch = vi.fn().mockResolvedValue({
      status: 200,
      statusText: 'OK',
      json: () => Promise.resolve(mockData),
    });

    const result = await httpNode(
      { url: 'https://api.example.com/data', method: 'GET' },
      {}
    );

    expect(result.status).toBe(200);
    expect(result.statusText).toBe('OK');
    expect(result.data).toEqual(mockData);
    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.example.com/data',
      expect.objectContaining({ method: 'GET' })
    );
  });

  it('should resolve template variables in URL', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      status: 200,
      statusText: 'OK',
      json: () => Promise.resolve({}),
    });

    await httpNode(
      { url: 'https://api.example.com/users/{{userId}}', method: 'GET' },
      { userId: '42' }
    );

    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.example.com/users/42',
      expect.any(Object)
    );
  });

  it('should send body for POST requests', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      status: 201,
      statusText: 'Created',
      json: () => Promise.resolve({ created: true }),
    });

    const result = await httpNode(
      {
        url: 'https://api.example.com/items',
        method: 'POST',
        body: '{"name": "test"}',
      },
      {}
    );

    expect(result.status).toBe(201);
    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.example.com/items',
      expect.objectContaining({
        method: 'POST',
        body: '{"name": "test"}',
      })
    );
  });

  it('should default to GET method', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      status: 200,
      statusText: 'OK',
      json: () => Promise.resolve({}),
    });

    await httpNode({ url: 'https://example.com' }, {});

    expect(global.fetch).toHaveBeenCalledWith(
      'https://example.com',
      expect.objectContaining({ method: 'GET' })
    );
  });

  it('should handle non-JSON responses', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      status: 200,
      statusText: 'OK',
      json: () => Promise.reject(new Error('not JSON')),
      text: () => Promise.resolve('plain text response'),
    });

    const result = await httpNode({ url: 'https://example.com' }, {});
    expect(result.data).toBe('plain text response');
  });
});

