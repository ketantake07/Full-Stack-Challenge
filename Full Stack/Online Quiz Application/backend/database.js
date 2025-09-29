const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = process.env.NODE_ENV === 'test' 
  ? ':memory:' 
  : path.join(__dirname, 'quiz.db');
const db = new sqlite3.Database(dbPath);

// Initialize database with sample questions
const initDatabase = () => {
  return new Promise((resolve) => {
    db.serialize(() => {
      // Create questions table
      db.run(`CREATE TABLE IF NOT EXISTS questions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        option_a TEXT NOT NULL,
        option_b TEXT NOT NULL,
        option_c TEXT NOT NULL,
        option_d TEXT NOT NULL,
        correct_answer TEXT NOT NULL
      )`);

      // Insert sample questions
      const questions = [
        {
          text: "What is the capital of France?",
          option_a: "London",
          option_b: "Berlin",
          option_c: "Paris",
          option_d: "Madrid",
          correct_answer: "c"
        },
        {
          text: "Which planet is known as the Red Planet?",
          option_a: "Venus",
          option_b: "Mars",
          option_c: "Jupiter",
          option_d: "Saturn",
          correct_answer: "b"
        },
        {
          text: "What is 2 + 2?",
          option_a: "3",
          option_b: "4",
          option_c: "5",
          option_d: "6",
          correct_answer: "b"
        },
        {
          text: "Who wrote 'Romeo and Juliet'?",
          option_a: "Charles Dickens",
          option_b: "Mark Twain",
          option_c: "William Shakespeare",
          option_d: "Jane Austen",
          correct_answer: "c"
        },
        {
          text: "What is the largest ocean on Earth?",
          option_a: "Atlantic Ocean",
          option_b: "Indian Ocean",
          option_c: "Arctic Ocean",
          option_d: "Pacific Ocean",
          correct_answer: "d"
        }
      ];

      // Clear existing data and insert fresh questions
      db.run('DELETE FROM questions', () => {
        const stmt = db.prepare(`INSERT INTO questions 
          (text, option_a, option_b, option_c, option_d, correct_answer) 
          VALUES (?, ?, ?, ?, ?, ?)`);

        questions.forEach(q => {
          stmt.run(q.text, q.option_a, q.option_b, q.option_c, q.option_d, q.correct_answer);
        });

        stmt.finalize(() => {
          resolve();
        });
      });
    });
  });
};

module.exports = { db, initDatabase };