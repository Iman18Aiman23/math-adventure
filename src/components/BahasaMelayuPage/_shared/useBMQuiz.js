import { useState, useRef, useMemo, useCallback } from 'react';
import { shuffle } from '../../PendidikanIslamPage/_shared/utils';
import { playSound } from '../../../utils/soundManager';

function preparePool(allQuestions, totalRounds) {
  const picked = shuffle(allQuestions).slice(0, totalRounds);
  const answers = {};
  const pool = picked.map(q => {
    const opts = shuffle(q.options);
    const uid = q.question + '|' + (q.audioText || q.emoji || q.question);
    answers[uid] = { answer: q.answer, correctIndex: opts.indexOf(q.answer) };
    return {
      _uid: uid,
      question: q.question,
      options: opts,
      audioText: q.audioText || '',
      emoji: q.emoji || '',
      penerangan: q.penerangan || '',
      // Optional visual-prompt fields used by the compact KV completion quiz.
      word: q.word || '',
      rest: q.rest || '',
      blank: q.blank || '',
      jawi: q.jawi || '',
      quizIllustration: q.quizIllustration || null,
    };
  });
  return { pool, answers };
}

export default function useBMQuiz(currentQuestions, reviewQuestions, totalRounds = 15) {
  const allQuestions = useMemo(() => {
    const ratio = 0.7;
    const maxCurrent = Math.ceil(totalRounds * ratio);
    const maxReview = totalRounds - maxCurrent;            // review cap (~30% of a round)
    // Take up to the review cap, then BACKFILL the rest from current questions so
    // the quiz always reaches `totalRounds`. (Review banks are empty for now —
    // without backfill the round would only be 70% full, e.g. 7/10. When review
    // questions exist later, they still take their ~30% share first.)
    const reviewCount = Math.min(reviewQuestions.length, maxReview);
    const currentCount = Math.min(currentQuestions.length, totalRounds - reviewCount);
    const picked = [
      ...shuffle(currentQuestions).slice(0, currentCount),
      ...shuffle(reviewQuestions).slice(0, reviewCount),
    ];
    return shuffle(picked);
  }, [currentQuestions, reviewQuestions, totalRounds]);

  const initial = useMemo(() => preparePool(allQuestions, totalRounds), [allQuestions, totalRounds]);
  const ansRef = useRef(initial.answers);
  const [pool, setPool] = useState(initial.pool);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);
  const [correctIdx, setCorrectIdx] = useState(-1);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [finished, setFinished] = useState(false);

  const currentQ = pool?.[idx];

  const handleChoose = useCallback((i) => {
    if (answered) return;
    const answer = ansRef.current[currentQ._uid];
    setAnswered(true);
    setSelected(i);
    setCorrectIdx(answer.correctIndex);
    setCorrectAnswer(answer.answer);
    if (i === answer.correctIndex) {
      setScore(s => s + 1);
      playSound('correct');
    } else {
      playSound('wrong');
    }
  }, [answered, currentQ]);

  const handleNext = useCallback(() => {
    if (idx + 1 < pool.length) {
      setIdx(i => i + 1);
      setAnswered(false);
      setSelected(null);
      setCorrectIdx(-1);
      setCorrectAnswer('');
    } else {
      setFinished(true);
    }
  }, [idx, pool.length]);

  const handleRestart = useCallback(() => {
    const { pool: newPool, answers: newAnswers } = preparePool(allQuestions, totalRounds);
    ansRef.current = newAnswers;
    setPool(newPool);
    setIdx(0);
    setScore(0);
    setAnswered(false);
    setSelected(null);
    setCorrectIdx(-1);
    setCorrectAnswer('');
    setFinished(false);
  }, [allQuestions, totalRounds]);

  const handleStart = useCallback(() => {
    setIdx(0);
    setScore(0);
    setAnswered(false);
    setSelected(null);
    setCorrectIdx(-1);
    setCorrectAnswer('');
    setFinished(false);
  }, []);

  return {
    pool,
    idx,
    score,
    answered,
    selected,
    finished,
    correctIdx,
    correctAnswer,
    currentQ,
    totalRounds: pool.length,
    handleChoose,
    handleNext,
    handleRestart,
    handleStart,
  };
}
