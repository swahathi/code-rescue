import React, { useEffect, useState } from 'react';
import './StartScreen.css';

const TITLE = 'Code Rescue';

function StartScreen({ onStart }) {
  const [displayText, setDisplayText] = useState('');
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    let index = 0;

    const typingInterval = setInterval(() => {
      index += 1;
      setDisplayText(TITLE.slice(0, index));

      if (index >= TITLE.length) {
        clearInterval(typingInterval);
        setShowButton(true);
      }
    }, 120);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="start-screen">
      <div className="terminal-panel">
        <h1 className="start-title">
          {displayText}
          <span className="cursor" aria-hidden="true">|</span>
        </h1>

        {showButton && (
          <button type="button" className="start-button" onClick={onStart}>
            Ready to Debug
          </button>
        )}
      </div>
    </section>
  );
}

export default StartScreen;
