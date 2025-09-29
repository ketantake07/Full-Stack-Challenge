const request = require('supertest');
const app = require('./server');
const sqlite3 = require('sqlite3').verbose();

describe('Employee API', () => {
  let db;

  beforeAll(() => {
    // Use in-memory database for testing
    db = new sqlite3.Database(':memory:');
    db.serialize(() => {
      db.run(`CREATE TABLE IF NOT EXISTS employees (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        position TEXT NOT NULL
      )`);
    });
  });

  afterAll(() => {
    db.close();
  });

  beforeEach(() => {
    // Clear the table before each test
    db.run('DELETE FROM employees');
  });

  describe('POST /api/employees', () => {
    it('should create a new employee', async () => {
      const employeeData = {
        name: 'John Doe',
        email: 'john@example.com',
        position: 'Developer'
      };

      const response = await request(app)
        .post('/api/employees')
        .send(employeeData)
        .expect(201);

      expect(response.body).toMatchObject(employeeData);
      expect(response.body.id).toBeDefined();
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/employees')
        .send({ name: 'John Doe' })
        .expect(400);

      expect(response.body.error).toBe('Name, email, and position are required');
    });
  });

  describe('GET /api/employees', () => {
    it('should return all employees', async () => {
      // First create an employee
      await request(app)
        .post('/api/employees')
        .send({
          name: 'Jane Smith',
          email: 'jane@example.com',
          position: 'Manager'
        });

      const response = await request(app)
        .get('/api/employees')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/employees/:id', () => {
    it('should return a specific employee', async () => {
      // Create an employee first
      const createResponse = await request(app)
        .post('/api/employees')
        .send({
          name: 'Bob Johnson',
          email: 'bob@example.com',
          position: 'Designer'
        });

      const employeeId = createResponse.body.id;

      const response = await request(app)
        .get(`/api/employees/${employeeId}`)
        .expect(200);

      expect(response.body.name).toBe('Bob Johnson');
      expect(response.body.email).toBe('bob@example.com');
    });

    it('should return 404 for non-existent employee', async () => {
      const response = await request(app)
        .get('/api/employees/999')
        .expect(404);

      expect(response.body.error).toBe('Employee not found');
    });
  });

  describe('PUT /api/employees/:id', () => {
    it('should update an existing employee', async () => {
      // Create an employee first
      const createResponse = await request(app)
        .post('/api/employees')
        .send({
          name: 'Alice Brown',
          email: 'alice@example.com',
          position: 'Analyst'
        });

      const employeeId = createResponse.body.id;
      const updatedData = {
        name: 'Alice Brown-Smith',
        email: 'alice.smith@example.com',
        position: 'Senior Analyst'
      };

      const response = await request(app)
        .put(`/api/employees/${employeeId}`)
        .send(updatedData)
        .expect(200);

      expect(response.body).toMatchObject(updatedData);
    });

    it('should return 404 for non-existent employee', async () => {
      const response = await request(app)
        .put('/api/employees/999')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          position: 'Tester'
        })
        .expect(404);

      expect(response.body.error).toBe('Employee not found');
    });
  });

  describe('DELETE /api/employees/:id', () => {
    it('should delete an existing employee', async () => {
      // Create an employee first
      const createResponse = await request(app)
        .post('/api/employees')
        .send({
          name: 'Charlie Wilson',
          email: 'charlie@example.com',
          position: 'Coordinator'
        });

      const employeeId = createResponse.body.id;

      const response = await request(app)
        .delete(`/api/employees/${employeeId}`)
        .expect(200);

      expect(response.body.message).toBe('Employee deleted successfully');

      // Verify employee is deleted
      await request(app)
        .get(`/api/employees/${employeeId}`)
        .expect(404);
    });

    it('should return 404 for non-existent employee', async () => {
      const response = await request(app)
        .delete('/api/employees/999')
        .expect(404);

      expect(response.body.error).toBe('Employee not found');
    });
  });
});