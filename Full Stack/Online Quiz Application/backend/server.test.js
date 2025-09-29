const request = require('supertest');
const app = require('./server');
const { initDatabase, db } = require('./database');

// Reset function for tests
const resetDatabase = () => {
  return new Promise((resolve) => {
    db.run('DROP TABLE IF EXISTS questions', () => {
      resolve();
    });
  });
};

describe('Quiz API', () => {
  beforeAll(async () => {
    // Initialize database once before all tests
    await resetDatabase();
    await initDatabase();
  });
  test('GET /api/questions should return questions without correct answers', async () => {
    const response = await request(app).get('/api/questions');
    
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
    
    // Check that correct_answer is not included
    response.body.forEach(question => {
      expect(question).toHaveProperty('id');
      expect(question).toHaveProperty('text');
      expect(question).toHaveProperty('option_a');
      expect(question).toHaveProperty('option_b');
      expect(question).toHaveProperty('option_c');
      expect(question).toHaveProperty('option_d');
      expect(question).not.toHaveProperty('correct_answer');
    });
  });

  test('POST /api/submit should calculate score correctly', async () => {
    // First get questions to know the structure
    const questionsResponse = await request(app).get('/api/questions');
    const questions = questionsResponse.body;
    
    // Build correct answers based on actual question IDs
    const correctAnswers = {};
    const expectedAnswers = ['c', 'b', 'b', 'c', 'd']; // Paris, Mars, 4, Shakespeare, Pacific Ocean
    
    questions.forEach((question, index) => {
      correctAnswers[question.id] = expectedAnswers[index];
    });
    
    const response = await request(app)
      .post('/api/submit')
      .send({ answers: correctAnswers });
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('score');
    expect(response.body).toHaveProperty('total');
    expect(response.body).toHaveProperty('percentage');
    expect(response.body).toHaveProperty('results');
    expect(response.body.score).toBe(questions.length);
    expect(response.body.total).toBe(questions.length);
    expect(response.body.percentage).toBe(100);
  });

  test('POST /api/submit should handle incorrect answers', async () => {
    // Get questions to build wrong answers with correct IDs
    const questionsResponse = await request(app).get('/api/questions');
    const questions = questionsResponse.body;
    
    const wrongAnswers = {};
    questions.forEach(question => {
      wrongAnswers[question.id] = 'a'; // All wrong answers
    });
    
    const response = await request(app)
      .post('/api/submit')
      .send({ answers: wrongAnswers });
    
    expect(response.status).toBe(200);
    expect(response.body.score).toBe(0);
    expect(response.body.percentage).toBe(0);
  });
});