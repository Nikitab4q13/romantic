import { useState } from 'react';
import { KeyRound, Star } from 'lucide-react';
import { content } from '../data/content';

type PuzzleContent = typeof content.interactivePuzzle;
type Props = { text: PuzzleContent; continueLabel: string; onComplete: () => void };
const stars = [
  { id: 'handle-end', x: 12, y: 18, size: 18 },
  { id: 'handle-middle', x: 31, y: 22, size: 17 },
  { id: 'handle-near', x: 43, y: 43, size: 16 },
  { id: 'bowl-left-top', x: 57, y: 58, size: 17 },
  { id: 'bowl-right-top', x: 88, y: 68, size: 18 },
  { id: 'bowl-right-bottom', x: 80, y: 91, size: 17 },
  { id: 'bowl-left-bottom', x: 54, y: 80, size: 17 },
  { id: 'decoy-a', x: 16, y: 22, size: 13 },
  { id: 'decoy-b', x: 58, y: 25, size: 12 },
  { id: 'decoy-c', x: 69, y: 76, size: 14 },
  { id: 'decoy-d', x: 88, y: 24, size: 12 },
  { id: 'decoy-e', x: 43, y: 76, size: 13 },
];
const sequence = ['handle-end', 'handle-middle', 'handle-near', 'bowl-left-top', 'bowl-right-top', 'bowl-right-bottom', 'bowl-left-bottom'];
const points: Record<string, [number, number]> = Object.fromEntries(stars.map((star) => [star.id, [star.x, star.y]]));
const segments = [
  ['handle-end', 'handle-middle'],
  ['handle-middle', 'handle-near'],
  ['handle-near', 'bowl-left-top'],
  ['bowl-left-top', 'bowl-right-top'],
  ['bowl-right-top', 'bowl-right-bottom'],
  ['bowl-right-bottom', 'bowl-left-bottom'],
  ['bowl-left-bottom', 'bowl-left-top'],
];

export default function LakePuzzle({ text, continueLabel, onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [wrongPick, setWrongPick] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const complete = step === sequence.length;
  const connectedSegments = complete ? segments.length : Math.max(0, step - 1);

  function chooseStar(id: string) {
    if (complete) return;
    if (id !== sequence[step]) { setWrongPick(true); return; }
    setWrongPick(false);
    setStep((current) => current + 1);
  }

  return <section className="puzzle-panel" aria-live="polite">
    <p className="eyebrow">{content.ui.puzzleEyebrow}</p>
    <h3>{text.title}</h3>
    <p>{text.instruction}</p>
    <button className="text-button puzzle-hint-button" type="button" aria-expanded={hintVisible} onClick={() => setHintVisible((value) => !value)}>
      {hintVisible ? 'Скрыть подсказку' : 'Подсказка'}
    </button>
    {hintVisible && <p className="puzzle-hint" role="status">{text.hint}</p>}
    <p className="puzzle-progress">{text.progress.replace('{found}', String(step))}</p>
    {wrongPick && !complete && <p className="puzzle-feedback" role="status">{text.wrong}</p>}
    <div className={'puzzle-shore' + (complete ? ' puzzle-shore--found' : '')}>
      <svg className="puzzle-constellation-lines" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 2, pointerEvents: 'none' }} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {segments.slice(0, connectedSegments).map(([from, to], index) => {
          const [x1, y1] = points[from];
          const [x2, y2] = points[to];
          return <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(245, 220, 160, .78)" strokeWidth=".7" vectorEffect="non-scaling-stroke" />;
        })}
      </svg>
      <span className="puzzle-reed puzzle-reed--left" /><span className="puzzle-reed puzzle-reed--right" />
      {stars.map((star, index) => {
        const found = sequence.slice(0, step).includes(star.id);
        const isNext = !complete && sequence[step] === star.id;
        return <button key={star.id} type="button" className={'puzzle-star-button' + (found ? ' is-found' : '') + (isNext ? ' is-next' : '')}
          style={{ left: star.x + '%', top: star.y + '%' }} onClick={() => chooseStar(star.id)}
          aria-label={text.starLabel.replace('{number}', String(index + 1)) + (found ? ' — найдено' : '')} disabled={complete}>
          <Star size={star.size} aria-hidden="true" />
        </button>;
      })}
      {complete && <span className="puzzle-key-reveal" aria-hidden="true"><span className="puzzle-key-glow" /><KeyRound size={32} strokeWidth={1.6} /></span>}
    </div>
    {complete && <div className="puzzle-success"><p>{text.success}</p><button className="storybook-button" onClick={onComplete}>{continueLabel}<span aria-hidden="true">↗</span></button></div>}
  </section>;
}
