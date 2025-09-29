import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizState, setQuizState] = useState('start'); // start, quiz, results
  const [results, setResults] = useState(null);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes timer

  useEffect(() => {
    if (quizState === 'quiz' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && quizState === 'quiz') {
      handleSubmit();
    }
  }, [timeLeft, quizState]);

  const fetchQuestions = async () => {
    try {
      const response = await fetch('/api/questions');
      const data = await response.json();
      setQuestions(data);
    } catch (error) {
      console.error('Error fetching questions:', error);
    }
  };

  const startQuiz = () => {
    fetchQuestions();
    setQuizState('quiz');
    setTimeLeft(300);
  };

  const handleAnswerSelect = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ answers }),
      });
      const data = await response.json();
      setResults(data);
      setQuizState('results');
    } catch (error) {
      console.error('Error submitting quiz:', error);
    }
  };

  const resetQuiz = () => {
    setQuestions([]);
    setCurrentQuestion(0);
    setAnswers({});
    setQuizState('start');
    setResults(null);
    setTimeLeft(300);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (quizState === 'start') {
    return (
      <div className="app start-mode">
        <div className="start-screen">
          <h1>Online Quiz Application</h1>
          <p>Test your knowledge with our 5-question quiz!</p>
          <p>You have 5 minutes to complete the quiz.</p>
          <button onClick={startQuiz} className="start-btn">
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (quizState === 'quiz' && questions.length > 0) {
    const question = questions[currentQuestion];
    const isLastQuestion = currentQuestion === questions.length - 1;

    return (
      <div className="app quiz-mode">
        <div className="quiz-header">
          <div className="timer">Time Left: {formatTime(timeLeft)}</div>
          <div className="progress">
            Question {currentQuestion + 1} of {questions.length}
          </div>
        </div>
        
        <div className="quiz-container">
          <h2>{question.text}</h2>
          
          <div className="options">
            {['a', 'b', 'c', 'd'].map(option => (
              <label key={option} className="option">
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={option}
                  checked={answers[question.id] === option}
                  onChange={() => handleAnswerSelect(question.id, option)}
                />
                <span>{question[`option_${option}`]}</span>
              </label>
            ))}
          </div>
          
          <div className="navigation">
            <button 
              onClick={handlePrevious} 
              disabled={currentQuestion === 0}
              className="nav-btn"
            >
              Previous
            </button>
            
            {isLastQuestion ? (
              <button onClick={handleSubmit} className="submit-btn">
                Submit Quiz
              </button>
            ) : (
              <button onClick={handleNext} className="nav-btn">
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (quizState === 'results' && results) {
    return (
      <div className="app start-mode">
        <div className="results-screen">
          <h1>Quiz Results</h1>
          <div className="score">
            <h2>Your Score: {results.score}/{results.total}</h2>
            <p>Percentage: {results.percentage}%</p>
          </div>
          
          <div className="detailed-results">
            <h3>Question Breakdown:</h3>
            {results.results.map((result, index) => {
              const question = questions.find(q => q.id === result.questionId);
              return (
                <div key={result.questionId} className={`result-item ${result.isCorrect ? 'correct' : 'incorrect'}`}>
                  <p><strong>Q{index + 1}:</strong> {question?.text}</p>
                  <p>Your answer: {result.userAnswer ? question[`option_${result.userAnswer}`] : 'Not answered'}</p>
                  {!result.isCorrect && (
                    <p>Correct answer: {question[`option_${result.correctAnswer}`]}</p>
                  )}
                  <span className="status">{result.isCorrect ? '✓' : '✗'}</span>
                </div>
              );
            })}
          </div>
          
          <button onClick={resetQuiz} className="restart-btn">
            Take Quiz Again
          </button>
        </div>
      </div>
    );
  }

  return <div className="app">Loading...</div>;
};

export default App;