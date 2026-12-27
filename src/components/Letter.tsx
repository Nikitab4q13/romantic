import { X } from 'lucide-react';

export type LetterContent = {
  eyebrow: string;
  title: string;
  greeting: string;
  paragraphs: readonly string[];
  signoff: string;
};

type Props = {
  letter: LetterContent;
  onClose?: () => void;
  continueLabel?: string;
  onContinue?: () => void;
  final?: boolean;
  closeLabel: string;
};

export default function Letter({ letter, onClose, continueLabel, onContinue, final = false, closeLabel }: Props) {
  return <section className={`letter-card${final ? ' letter-card--final' : ''}`} role="dialog" aria-modal="true" aria-label={letter.title}>
    {onClose && <button className="icon-button letter-close" onClick={onClose} aria-label={closeLabel}><X size={19} /></button>}
    <p className="eyebrow letter-eyebrow">{letter.eyebrow}</p>
    <h2>{letter.title}</h2>
    <div className="letter-copy">
      <p className="letter-greeting">{letter.greeting}</p>
      {letter.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      <p className="letter-signoff">{letter.signoff}</p>
    </div>
    {onContinue && continueLabel && <button className="storybook-button" onClick={onContinue}>{continueLabel}<span aria-hidden="true">↗</span></button>}
  </section>;
}
