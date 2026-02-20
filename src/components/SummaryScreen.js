import React from 'react';

const getRank = (score) => {
  if (score >= 140) return 'Debug Master';
  if (score >= 100) return 'Software Engineer';
  if (score >= 60) return 'Junior Developer';
  return 'Intern';
};

function SummaryScreen({ score, onRestart }) {
  return (
    <section className="round-screen">
      <h2>Mission Complete</h2>
      <p>Final Score: {score}</p>
      <p>Rank: {getRank(score)}</p>
      <button type="button" className="action-button" onClick={onRestart}>
        Play Again
      </button>
    </section>
  );
}

export default SummaryScreen;
