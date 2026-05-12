import { describe, it, expect, beforeAll, afterAll, afterEach } from '@jest/globals';
import request from 'supertest';
import app from '../app.js';
import { connectTestDB, clearDB, disconnectTestDB } from './testHelper.js';

beforeAll(async () => { await connectTestDB(); });
afterEach(async () => { await clearDB(); });
afterAll(async () => { await disconnectTestDB(); });

// Apufunktio: rekisteröi ja kirjaudu – palauta token
async function loginAs(username) {
  const email = `${username}@test.com`;
  await request(app).post('/api/auth/register')
    .send({ username, email, password: 'salasana123' });
  const res = await request(app).post('/api/auth/login')
    .send({ email, password: 'salasana123' });
  return res.body.token;
}

describe('POST /api/books', () => {

  it('lisää kirjan kirjautuneelle käyttäjälle', async () => {
    const token = await loginAs('matti');

    const res = await request(app)
      .post('/api/books')
      .set('Authorization', `Bearer ${token}`)    // asetetaan token headeriin
      .send({ title: 'Tuntematon sotilas', author: 'Väinö Linna', year: 1954, genre: 'Sota' })
      .expect(201);

    expect(res.body.title).toBe('Tuntematon sotilas');
    expect(res.body.owner).toBeDefined();
  });

  it('hylkää pyynnön ilman tokenia (401)', async () => {
    await request(app)
      .post('/api/books')
      .send({ title: 'Kirja', author: 'Kirjailija', year: 2020, genre:'genre' })
      .expect(401);
  });
});

describe('DELETE /api/books/:id', () => {

  it('estää toisen käyttäjän kirjan poistamisen (403)', async () => {
    const matinToken  = await loginAs('matti');
    const pekkaToken  = await loginAs('pekka');

    // Matti lisää kirjan
    const addRes = await request(app)
      .post('/api/books')
      .set('Authorization', `Bearer ${matinToken}`)
      .send({ title: 'Matin kirja', author: 'Matti', year: 2020, genre:'genre' });

    const bookId = addRes.body._id;

    // Pekka yrittää poistaa sen
    const deleteRes = await request(app)
      .delete(`/api/books/${bookId}`)
      .set('Authorization', `Bearer ${pekkaToken}`)
      .expect(403);

    expect(deleteRes.body.error).toMatch(/Ei oikeutta/);
  });
});