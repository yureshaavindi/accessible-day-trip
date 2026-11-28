const request = require('supertest');
const app = require('../server');

describe('TravelEase LK API', () => {
  test('health endpoint responds successfully', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
  });

  test('destination listing returns at least six destinations', async () => {
    const response = await request(app).get('/api/destinations');
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(6);
  });

  test('destination details returns a known destination', async () => {
    const response = await request(app).get('/api/destinations/ella');
    expect(response.status).toBe(200);
    expect(response.body.data.name).toBe('Ella');
  });

  test('missing destinations return 404', async () => {
    const response = await request(app).get('/api/destinations/not-a-place');
    expect(response.status).toBe(404);
  });

  test('valid recommendations include scores and explanations', async () => {
    const response = await request(app).post('/api/recommendations').send({ budget: 'medium', interests: ['beach'] });
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBeGreaterThan(0);
    expect(response.body.data[0]).toEqual(expect.objectContaining({ matchScore: expect.any(Number), explanation: expect.any(String) }));
  });

  test('budget matching returns only destinations in the requested budget', async () => {
    const response = await request(app).post('/api/recommendations').send({ budget: 'high' });
    expect(response.status).toBe(200);
    expect(response.body.data.every(({ destination }) => destination.budgetLevel === 'high')).toBe(true);
  });

  test('accessibility filtering excludes unknown accessibility records', async () => {
    const response = await request(app).post('/api/recommendations').send({ accessibilityNeeds: ['step-free'] });
    expect(response.status).toBe(200);
    expect(response.body.data).toEqual([]);
  });

  test('invalid input returns 400', async () => {
    const response = await request(app).post('/api/recommendations').send({ budget: 'unlimited' });
    expect(response.status).toBe(400);
    expect(response.body.error).toMatch(/budget/);
  });

  test('unsupported accessibility request returns empty recommendations', async () => {
    const response = await request(app).post('/api/recommendations').send({ accessibilityNeeds: ['wheelchair'] });
    expect(response.status).toBe(200);
    expect(response.body.data).toEqual([]);
  });

  test('recommendations are ordered by descending match score', async () => {
    const response = await request(app).post('/api/recommendations').send({ budget: 'medium', interests: ['beach', 'coast'] });
    const scores = response.body.data.map(({ matchScore }) => matchScore);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
  });

  test('all recommendation scores remain between 0 and 100', async () => {
    const response = await request(app).post('/api/recommendations').send({ budget: 'medium', interests: ['beach', 'coast', 'nature'] });
    expect(response.status).toBe(200);
    expect(response.body.data.every(({ matchScore }) => matchScore >= 0 && matchScore <= 100)).toBe(true);
  });

  test('default CORS allows the frontend development origin', async () => {
    const response = await request(app).get('/api/health').set('Origin', 'http://localhost:5173');
    expect(response.status).toBe(200);
    expect(response.headers['access-control-allow-origin']).toBe('http://localhost:5173');
  });

  test('disallowed CORS origins return 403', async () => {
    const response = await request(app).get('/api/health').set('Origin', 'http://localhost:5174');
    expect(response.status).toBe(403);
    expect(response.body.error).toMatch(/CORS/);
  });
});
