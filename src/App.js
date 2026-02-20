import React, { useEffect, useMemo, useRef, useState } from 'react';
import StartScreen from './components/StartScreen';
import RoundOne from './components/RoundOne';
import RoundTwo from './components/RoundTwo';
import RoundThree from './components/RoundThree';
import SummaryScreen from './components/SummaryScreen';
import syntaxQuestions from './data/syntaxQuestions';
import logicQuestions from './data/logicQuestions';
import conversionQuestions from './data/conversionQuestions';
import './App.css';

const QUESTIONS_PER_ROUND = 2;
const QUESTION_TIME = 30;

const pickRandomQuestions = (questions) => {
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, QUESTIONS_PER_ROUND);
};

function App() {
  const [score, setScore] = useState(0);
  const [currentRound, setCurrentRound] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timerValue, setTimerValue] = useState(QUESTION_TIME);
  const [showBugExplosion, setShowBugExplosion] = useState(false);
  const [selectedQuestions, setSelectedQuestions] = useState({ 1: [], 2: [], 3: [] });
  const explosionTimeoutRef = useRef(null);

  const activeQuestion = useMemo(() => {
    if (currentRound < 1 || currentRound > 3) return null;
    return selectedQuestions[currentRound][currentQuestionIndex] || null;
  }, [currentQuestionIndex, currentRound, selectedQuestions]);

  useEffect(() => () => clearTimeout(explosionTimeoutRef.current), []);

  const triggerBugExplosion = () => {
    setShowBugExplosion(true);
    clearTimeout(explosionTimeoutRef.current);
    explosionTimeoutRef.current = setTimeout(() => setShowBugExplosion(false), 500);
  };

  const startGame = () => {
    setSelectedQuestions({
      1: pickRandomQuestions(syntaxQuestions),
      2: pickRandomQuestions(logicQuestions),
      3: pickRandomQuestions(conversionQuestions),
    });
    setScore(0);
    setCurrentRound(1);
    setCurrentQuestionIndex(0);
    setTimerValue(QUESTION_TIME);
    setShowBugExplosion(false);
  };

  const moveToNextQuestion = () => {
    const isLastQuestionInRound = currentQuestionIndex >= QUESTIONS_PER_ROUND - 1;

    if (!isLastQuestionInRound) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setTimerValue(QUESTION_TIME);
      return;
    }

    if (currentRound < 3) {
      setCurrentRound((prev) => prev + 1);
      setCurrentQuestionIndex(0);
      setTimerValue(QUESTION_TIME);
      return;
    }

    setCurrentRound(4);
  };

  const handleAnswer = (isCorrect) => {
    setScore((prev) => (isCorrect ? prev + 10 + timerValue : Math.max(0, prev - 5)));
    if (!isCorrect) triggerBugExplosion();
    moveToNextQuestion();
  };

  useEffect(() => {
    if (currentRound < 1 || currentRound > 3) return undefined;

    const timerInterval = setInterval(() => {
      setTimerValue((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [currentRound, currentQuestionIndex]);

  useEffect(() => {
    if (currentRound >= 1 && currentRound <= 3 && timerValue === 0) {
      setScore((prev) => Math.max(0, prev - 5));
      triggerBugExplosion();
      moveToNextQuestion();
    }
  }, [timerValue, currentRound]);

  const sharedProps = {
    question: activeQuestion,
    onAnswer: handleAnswer,
    score,
    timer: timerValue,
    questionIndex: currentQuestionIndex,
    totalQuestions: QUESTIONS_PER_ROUND,
    showBugExplosion,
  };

  if (currentRound === 0) return <StartScreen onStart={startGame} />;
  if (currentRound === 1) return <RoundOne {...sharedProps} />;
  if (currentRound === 2) return <RoundTwo {...sharedProps} />;
  if (currentRound === 3) return <RoundThree {...sharedProps} />;
  return <SummaryScreen score={score} onRestart={startGame} />;
}

export default App;
