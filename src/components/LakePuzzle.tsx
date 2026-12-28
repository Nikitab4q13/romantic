import { useState } from 'react';
import { KeyRound, Star } from 'lucide-react';
import { content } from '../data/content';

type PuzzleContent = typeof content.interactivePuzzle;
type Props = { text: PuzzleContent; continueLabel: string; onComplete: () => void };

const sequence = ['west', 'highest', 'east'] as const;
const stars = [
  { id: 'west', left: 11, top: 55, size: 18 },
  { id: 'decoy-a', left: 25, top: 28, size: 13 },
  { id: 'decoy-b', left: 39, top: 48, size: 16 },
  { id: 'highest', left: 53, top: 18, size: 19 },
  { id: 'decoy-c', left: 70, top: 34, size: 12 },
  { id: 'east', left: 88, top: 54, size: 17 },
  { id: 'decoy-d', left: 72, top: 72, size: 14 },
];

export default function LakePuzzle({ text, continueLabel, onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [wrongPick, setWrongPick] = useState(false);
  const complete = step === sequence.length;

  function chooseStar(id: string) {
    if (complete) return;
    if (id !== sequence[step]) {
      setWrongPick(true);
      return;
    }
    setWrongPick(false);
    setStep((current) => current + 1);
  }

  return <section className="puzzle-panel" aria-live="polite">
    <p className="eyebrow">{content.ui.puzzleEyebrow}</p>
    <h3>{text.title}</h3>
    <p>{text.instruction}</p>
    <p className="puzzle-clue">{complete ? text.success : text.steps[step]}</p>
    <p className="puzzle-progress">{text.progress.replace('{found}', String(step))}</p>
    {wrongPick && !complete && <p className="puzzle-feedback" role="status">{text.wrong}</p>}
    <div className={`puzzle-shore${complete ? ' puzzle-shore--found' : ''}`}>
      <span className="puzzle-reed puzzle-reed--left" />
      <span className="puzzle-reed puzzle-reed--right" />
      {stars.map((star, index) => {
        const found = sequence.slice(0, step).includes(star.id as typeof sequence[number]);
        return <button
          key={star.id}
          type="button"
          className={`puzzle-star-button${found ? ' is-found' : ''}`}
          style={{ left: `${star.left}%`, top: `${star.top}%` }}
          onClick={() => chooseStar(star.id)}
          aria-label={text.starLabel.replace('{number}', String(index + 1)) + (found ? ' — найдено' : '')}
          disabled={complete}
        >
          <Star size={star.size} aria-hidden="true" />
        </button>;
      })}
      {complete && <span className="puzzle-key-reveal" aria-hidden="true"><span className="puzzle-key-glow" /><KeyRound size={32} strokeWidth={1.6} /></span>}
    </div>
    {complete && <div className="puzzle-success"><button className="storybook-button" onClick={onComplete}>{continueLabel}<span aria-hidden="true">↗</span></button></div>}
  </section>;
}
