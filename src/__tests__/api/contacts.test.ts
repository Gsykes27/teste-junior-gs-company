import { GET, PATCH } from '@/app/api/contacts/route';

jest.mock('next/server', () => ({
  NextResponse: {
    json: (data: unknown, init?: { status?: number }) => ({
      json: async () => data,
      status: init?.status ?? 200,
    }),
  },
}));

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe('GET /api/contacts', () => {
  it('retorna um array de contatos', async () => {
    const promise = GET();
    jest.runAllTimers();
    const res = await promise;
    const data = await res.json();

    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  });

  it('cada contato possui os campos obrigatórios', async () => {
    const promise = GET();
    jest.runAllTimers();
    const res = await promise;
    const data = await res.json();

    for (const contact of data) {
      expect(contact).toHaveProperty('id');
      expect(contact).toHaveProperty('name');
      expect(contact).toHaveProperty('phoneNumber');
      expect(contact).toHaveProperty('status');
      expect(contact).toHaveProperty('tags');
    }
  });

  it('status dos contatos é um valor válido', async () => {
    const promise = GET();
    jest.runAllTimers();
    const res = await promise;
    const data = await res.json();
    const validStatuses = ['active', 'inactive', 'blocked'];

    for (const contact of data) {
      expect(validStatuses).toContain(contact.status);
    }
  });

  it('retorna status HTTP 200', async () => {
    const promise = GET();
    jest.runAllTimers();
    const res = await promise;

    expect(res.status).toBe(200);
  });
});

describe('PATCH /api/contacts', () => {
  it('atualiza as tags de um contato existente', async () => {
    const req = new Request('http://localhost/api/contacts', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contactId: '1', tags: ['VIP', 'Premium'] }),
    });

    const res = await PATCH(req);
    const data = await res.json();

    expect(data.id).toBe('1');
    expect(data.tags).toEqual(['VIP', 'Premium']);
  });

  it('retorna 404 para contato inexistente', async () => {
    const req = new Request('http://localhost/api/contacts', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contactId: 'id-inexistente', tags: [] }),
    });

    const res = await PATCH(req);

    expect(res.status).toBe(404);
  });
});
