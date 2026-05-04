import { GET, PATCH } from '@/app/api/settings/route';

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

describe('GET /api/settings', () => {
  it('retorna as configuracoes da empresa', async () => {
    const promise = GET();
    jest.runAllTimers();
    const res = await promise;
    const data = await res.json();

    expect(data).toHaveProperty('companyName');
    expect(data).toHaveProperty('businessHours');
    expect(data).toHaveProperty('autoReply');
  });

  it('businessHours possui start, end e days', async () => {
    const promise = GET();
    jest.runAllTimers();
    const res = await promise;
    const data = await res.json();

    expect(data.businessHours).toHaveProperty('start');
    expect(data.businessHours).toHaveProperty('end');
    expect(data.businessHours).toHaveProperty('days');
    expect(Array.isArray(data.businessHours.days)).toBe(true);
  });

  it('autoReply possui enabled e message', async () => {
    const promise = GET();
    jest.runAllTimers();
    const res = await promise;
    const data = await res.json();

    expect(data.autoReply).toHaveProperty('enabled');
    expect(typeof data.autoReply.enabled).toBe('boolean');
    expect(data.autoReply).toHaveProperty('message');
    expect(typeof data.autoReply.message).toBe('string');
  });
});

describe('PATCH /api/settings', () => {
  it('atualiza o nome da empresa', async () => {
    const req = new Request('http://localhost/api/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ companyName: 'Nova Empresa' }),
    });

    const res = await PATCH(req);
    const data = await res.json();

    expect(data.companyName).toBe('Nova Empresa');
  });

  it('merge parcial preserva campos nao alterados', async () => {
    const req = new Request('http://localhost/api/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ companyName: 'Empresa Atualizada' }),
    });

    const res = await PATCH(req);
    const data = await res.json();

    expect(data).toHaveProperty('businessHours');
    expect(data).toHaveProperty('autoReply');
  });

  it('retorna status 200 ao atualizar', async () => {
    const req = new Request('http://localhost/api/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ companyName: 'GS Company' }),
    });

    const res = await PATCH(req);
    expect(res.status).toBe(200);
  });
});
