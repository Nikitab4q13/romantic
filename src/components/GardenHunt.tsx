import { useState, type CSSProperties } from 'react';
import { Sparkles } from 'lucide-react';
import type { PhotoMemory } from '../data/photos';
import type { content } from '../data/content';

type GardenCopy = typeof content.gardenMessages;
type Props = {
  photos: PhotoMemory[];
  foundIds: Set<string>;
  copy: GardenCopy;
  hintLabel: string;
  onOpen: (photo: PhotoMemory) => void;
};

export default function GardenHunt({ photos, foundIds, copy, hintLabel, onOpen }: Props) {
  const [hintVisible, setHintVisible] = useState(false);
  const nextHiddenIndex = photos.findIndex((photo) => !foundIds.has(photo.id));
  const hint = nextHiddenIndex >= 0 ? copy.areas[nextHiddenIndex % copy.areas.length] : '';
  return <section className="garden-hunt">
    <div className="garden-board" aria-label={copy.title}>
      <div className="garden-board-caption"><Sparkles size={16} /><span>{copy.title}</span></div>
      {photos.map((photo, index) => {
        const found = foundIds.has(photo.id);
        const position = photo.position;
        const label = found
          ? copy.revisitLabel.replace('{title}', photo.title)
          : copy.tapLabel.replace('{number}', String(index + 1));
        return <button
          key={photo.id}
          className={`garden-marker${found ? ' garden-marker--found' : ''}`}
          style={{ left: `${position.x}%`, top: `${position.y}%`, '--marker-tilt': `${position.tilt}deg`, '--firefly-delay': `${index * -0.62}s` } as CSSProperties}
          onClick={() => onOpen(photo)}
          aria-label={label}
        >
          {found ? <span className="tiny-polaroid"><img src={photo.src} alt="" /><i /></span> : <span className="firefly-seed"><i /><b>✧</b></span>}
        </button>;
      })}
      <span className="garden-board-floor" aria-hidden="true" />
    </div>
    <div className="garden-toolbar">
      <p className="memory-count">{copy.foundLabel.replace('{found}', String(foundIds.size)).replace('{total}', String(photos.length))}</p>
      <button className="text-button garden-hint-button" aria-expanded={hintVisible} onClick={() => setHintVisible((value) => !value)}>{hintLabel}</button>
    </div>
    {hintVisible && nextHiddenIndex >= 0 && <p className="garden-hint" role="status">{copy.hintLead} <strong>{hint}</strong></p>}
  </section>;
}
