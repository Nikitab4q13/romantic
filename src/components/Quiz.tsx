import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';

export type QuizQuestion = {
  prompt: string;
  options: readonly string[];
  correctIndex: number;
  hint: string;
  lovelyReply: string;
};

type Props = {
  questions: readonly QuizQuestion[];
  nextLabel: string;
  promptLabel: string;
  wrongLabel: string;
  needHintLabel: string;
  encouragement: string;
  counterLabel: string;
  onComplete: () => void;
  onAnswer?: (index: number) => void;
};

export default function Quiz({ questions, nextLabel, promptLabel, wrongLabel, needHintLabel, encouragement, counterLabel, onComplete, onAnswer }: Props) {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const current = questions[step];
  if (!current) return null;
  const correct = answer === current.correctIndex;

  function choose(index: number) {
    setAnswer(index);
    if (index === current.correctIndex) onAnswer?.(index);
  }

  function proceed() {
    if (step === questions.length - 1) {
      onComplete();
      return;
    }
    setStep((value) => value + 1);
    setAnswer(null);
    setShowHint(false);
  }

  return <div className="quiz-panel" aria-live="polite">
    <div className="quiz-progress" aria-label={counterLabel.replace('{current}', String(step + 1)).replace('{total}', String(questions.length))}>
      {questions.map((_, index) => <span key={index} className={index <= step ? 'is-lit' : ''} />)}
    </div>
    <p className="question-count">{counterLabel.replace('{current}', String(step + 1)).replace('{total}', String(questions.length))}</p>
    <h3>{current.prompt}</h3>
    <p className="quiz-prompt">{promptLabel}</p>
    <div className="answer-list">
      {current.options.map((option, index) => <button key={option} className={`answer-button${answer === index ? (correct ? ' answer-button--right' : ' answer-button--gentle') : ''}`} onClick={() => choose(index)}>
        <span className="answer-glyph">{answer === index && correct ? <Check size={17} /> : <span>{String.fromCharCode(65 + index)}</span>}</span>
        <span>{option}</span>
      </button>)}
    </div>
    {answer !== null && <div className={`quiz-feedback${correct ? ' quiz-feedback--right' : ''}`} role="status">
      <Sparkles size={16} aria-hidden="true" />
      <span>{correct ? current.lovelyReply : wrongLabel}</span>
      {correct && <button className="storybook-button storybook-button--small" onClick={proceed}>{nextLabel}<span aria-hidden="true">↗</span></button>}
    </div>}
    {!correct && <button className="text-button" onClick={() => setShowHint((value) => !value)}>{needHintLabel}</button>}
    {showHint && !correct && <p className="hint-text">{current.hint}</p>}
    {!correct && answer === null && <p className="quiz-soft-note">{encouragement}</p>}
  </div>;
}
