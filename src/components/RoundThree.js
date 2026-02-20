import React, { useEffect, useState } from 'react';

function RoundThree({ question, onAnswer, score, timer, questionIndex, totalQuestions, showBugExplosion }) {
  const [response, setResponse] = useState('');

  useEffect(() => {
    setResponse('');
  }, [question]);

  if (!question) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    const isCorrect = response.trim().toLowerCase() === question.answer.trim().toLowerCase();
    onAnswer(isCorrect);
  };

  return (
    <section className="round-screen">
      <h2>Round 3: Numeral System Conversion</h2>
      <p>Question {questionIndex + 1} / {totalQuestions}</p>
      <p>Score: {score} | Time: {timer}s</p>
      {showBugExplosion && <p className="bug-explosion">💥 Bug explosion!</p>}
      <p>{question.prompt}</p>

      <form onSubmit={handleSubmit}>
        <input
          className="answer-input"
          value={response}
          onChange={(event) => setResponse(event.target.value)}
          placeholder="Type your answer"
        />
        <button type="submit" className="action-button">Submit Answer</button>
      </form>
    </section>
  );
}

export default RoundThree;
