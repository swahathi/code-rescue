import React from 'react';

function RoundOne({ question, onAnswer, score, timer, questionIndex, totalQuestions, showBugExplosion }) {
  if (!question) return null;

  return (
    <section className="round-screen">
      <h2>Round 1: Syntax Hunt</h2>
      <p>Question {questionIndex + 1} / {totalQuestions}</p>
      <p>Score: {score} | Time: {timer}s</p>
      {showBugExplosion && <p className="bug-explosion">💥 Bug explosion!</p>}
      <p>{question.prompt}</p>

      <pre className="code-block">
        {question.lines.map((line, index) => (
          <button
            key={`${line}-${index}`}
            type="button"
            className="code-line"
            onClick={() => onAnswer(index === question.answerIndex)}
          >
            <span className="line-number">{index + 1}.</span> {line}
          </button>
        ))}
      </pre>
    </section>
  );
}

export default RoundOne;
