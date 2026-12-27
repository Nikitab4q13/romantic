import { useState } from 'react';
import { KeyRound, Sparkle, Star } from 'lucide-react';
import { content } from '../data/content';

type PuzzleContent = typeof content.interactivePuzzle;
type Props = { text: PuzzleContent; continueLabel: string; onComplete: () => void };

export default function LakePuzzle({ text, continueLabel, onComplete }: Props) {
  const [found, setFound] = useState(false);
  return <section className="puzzle-panel" aria-live="polite">
    <p className="eyebrow">{content.ui.puzzleEyebrow}</p>
    <h3>{text.title}</h3>
    <p>{text.instruction}</p>
    <div className={`puzzle-shore${found ? ' puzzle-shore--found' : ''}`}>
      <Star className="puzzle-star puzzle-star--one" size={18} aria-label={text.decoyLabel} />
      <Star className="puzzle-star puzzle-star--two" size={12} aria-label={text.decoyLabel} />
      <Star className="puzzle-star puzzle-star--three" size={15} aria-label={text.decoyLabel} />
      <span className="puzzle-reed puzzle-reed--left" />
      <span className="puzzle-reed puzzle-reed--right" />
      <button className={`puzzle-key${found ? ' puzzle-key--found' : ''}`} onClick={() => setFound(true)} aria-label={text.targetLabel}>
        <span className="puzzle-key-glow" /><KeyRound size={32} strokeWidth={1.6} />
      </button>
      {found && <span className="puzzle-found-spark"><Sparkle size={21} /></span>}
    </div>
    {found && <div className="puzzle-success"><p>{text.success}</p><button className="storybook-button" onClick={onComplete}>{continueLabel}<span aria-hidden="true">↗</span></button></div>}
  </section>;
}
