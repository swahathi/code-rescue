import React, { useEffect, useState } from 'react';

function RoundTwo({ question, onAnswer, score, timer, questionIndex, totalQuestions, showBugExplosion }) {
  const [editedLine, setEditedLine] = useState('');

  useEffect(() => {
    setEditedLine(question?.lines?.[question?.editableLineIndex] || '');
  }, [question]);

  if (!question) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    const isCorrect = editedLine.trim() === question.expectedLine.trim();
    onAnswer(isCorrect);
  };

  return (
    <section className="round-screen">
      <h2>Round 2: Logic Fix</h2>
      <p>Question {questionIndex + 1} / {totalQuestions}</p>
      <p>Score: {score} | Time: {timer}s</p>
      {showBugExplosion && <p className="bug-explosion">💥 Bug explosion!</p>}
      <p>{question.prompt}</p>

      <form onSubmit={handleSubmit}>
        <pre className="code-block">
          {question.lines.map((line, index) => (
            <div key={`${line}-${index}`} className="code-line static-line">
              <span className="line-number">{index + 1}.</span>
              {index === question.editableLineIndex ? (
                <input
                  value={editedLine}
                  onChange={(event) => setEditedLine(event.target.value)}
                  className="line-input"
                />
              ) : (
                <span>{line}</span>
              )}
            </div>
          ))}
        </pre>

        <button type="submit" className="action-button">Submit Fix</button>
      </form>
    </section>
  );
}

export default RoundTwo;
