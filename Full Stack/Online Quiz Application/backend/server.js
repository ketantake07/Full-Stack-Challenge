const express = require('express');
const cors = require('cors');
const { db, initDatabase } = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize database only in non-test environment
if (process.env.NODE_ENV !== 'test') {
  initDatabase();
}

// Get all questions (without correct answers)
app.get('/api/questions', (req, res) => {
  const query = `SELECT id, text, option_a, option_b, option_c, option_d FROM questions ORDER BY id`;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Debug endpoint to view all questions with answers (development only)
app.get('/api/debug/questions', (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(404).json({ error: 'Not found' });
  }
  
  const query = `SELECT * FROM questions ORDER BY id`;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Submit answers and get score
app.post('/api/submit', (req, res) => {
  const { answers } = req.body;
  
  if (!answers || typeof answers !== 'object') {
    return res.status(400).json({ error: 'Invalid answers format' });
  }

  const query = `SELECT id, correct_answer FROM questions ORDER BY id`;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    let score = 0;
    const results = [];

    rows.forEach(question => {
      const userAnswer = answers[question.id];
      const isCorrect = userAnswer === question.correct_answer;
      
      if (isCorrect) score++;
      
      results.push({
        questionId: question.id,
        userAnswer,
        correctAnswer: question.correct_answer,
        isCorrect
      });
    });

    res.json({
      score,
      total: rows.length,
      percentage: Math.round((score / rows.length) * 100),
      results
    });
  });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;