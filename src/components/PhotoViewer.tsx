import { X } from 'lucide-react';
import type { PhotoMemory } from '../data/photos';
import { content } from '../data/content';

type Props = { photo: PhotoMemory; onClose: () => void };

export default function PhotoViewer({ photo, onClose }: Props) {
  return <div className="viewer-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="photo-viewer" role="dialog" aria-modal="true" aria-label={photo.title}>
      <button className="icon-button viewer-close" onClick={onClose} aria-label={content.ui.photoClose}><X size={20} /></button>
      <div className="viewer-polaroid">
        <div className={`viewer-photo-wrap${photo.placeholder ? ' viewer-photo-wrap--placeholder' : ''}`}>
          <img src={photo.src} alt={photo.title} />
          {photo.placeholder && <span>{content.gardenMessages.emptyPhotoTitle}</span>}
        </div>
        <p>{photo.caption}</p>
      </div>
      <div className="viewer-story">
        <p className="eyebrow">{content.photoMemories.viewerEyebrow}</p>
        <h2>{photo.title}</h2>
        <p>{photo.story}</p>
        <button className="storybook-button storybook-button--small" onClick={onClose}>{content.ui.photoClose}<span aria-hidden="true">↗</span></button>
      </div>
    </section>
  </div>;
}
