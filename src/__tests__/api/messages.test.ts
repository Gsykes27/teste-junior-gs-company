import { GET, POST } from '@/app/api/messages/route';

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

describe('GET /api/messages', () => {
  it('retorna todas as mensagens sem filtro', async () => {
    const req = new Request('http://localhost/api/messages');
    const promise = GET(req);
    jest.runAllTimers();
    const res = await promise;
    const data = await res.json();

    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  });

  it('filtra mensagens por contactId', async () => {
    const req = new Request('http://localhost/api/messages?contactId=1');
    const promise = GET(req);
    jest.runAllTimers();
    const res = await promise;
    const data = await res.json();

    expect(data.length).toBeGreaterThan(0);
    expect(data.every((m: { contactId: string }) => m.contactId === '1')).toBe(true);
  });

  it('retorna array vazio para contactId sem mensagens', async () => {
    const req = new Request('http://localhost/api/messages?contactId=contato-sem-mensagem');
    const promise = GET(req);
    jest.runAllTimers();
    const res = await promise;
    const data = await res.json();

    expect(Array.isArray(data)).toBe(true);
    expect(data).toHaveLength(0);
  });

  it('cada mensagem possui os campos obrigatorios', async () => {
    const req = new Request('http://localhost/api/messages?contactId=1');
    const promise = GET(req);
    jest.runAllTimers();
    const res = await promise;
    const data = await res.json();

    for (const msg of data) {
      expect(msg).toHaveProperty('id');
      expect(msg).toHaveProperty('contactId');
      expect(msg).toHaveProperty('content');
      expect(msg).toHaveProperty('direction');
      expect(msg).toHaveProperty('status');
      expect(msg).toHaveProperty('timestamp');
    }
  });

  it('direction das mensagens e um valor valido', async () => {
    const req = new Request('http://localhost/api/messages?contactId=1');
    const promise = GET(req);
    jest.runAllTimers();
    const res = await promise;
    const data = await res.json();

    for (const msg of data) {
      expect(['inbound', 'outbound']).toContain(msg.direction);
    }
  });
});

describe('POST /api/messages', () => {
  it('cria uma nova mensagem outbound', async () => {
    const req = new Request('http://localhost/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contactId: '1', content: 'Mensagem de teste' }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(data.content).toBe('Mensagem de teste');
    expect(data.contactId).toBe('1');
    expect(data.direction).toBe('outbound');
    expect(data.status).toBe('sent');
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('timestamp');
  });

  it('retorna status 201 ao criar mensagem', async () => {
    const req = new Request('http://localhost/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contactId: '2', content: 'Outra mensagem' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(201);
  });

  it('retorna 400 quando content esta ausente', async () => {
    const req = new Request('http://localhost/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contactId: '1' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it('retorna 400 quando contactId esta ausente', async () => {
    const req = new Request('http://localhost/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: 'Mensagem sem contato' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it('retorna 400 quando o body esta vazio', async () => {
    const req = new Request('http://localhost/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});
