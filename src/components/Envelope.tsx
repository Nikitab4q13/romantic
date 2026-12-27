type Props = { name: string; onOpen: () => void; openLabel: string; opened: boolean };

export default function Envelope({ name, onOpen, openLabel, opened }: Props) {
  return <button className={`envelope${opened ? ' envelope--opened' : ''}`} onClick={onOpen} aria-label={openLabel}>
    <span className="envelope-halo" aria-hidden="true" />
    <span className="envelope-body" aria-hidden="true">
      <span className="envelope-paper"><i /></span>
      <span className="envelope-fold envelope-fold--left" />
      <span className="envelope-fold envelope-fold--right" />
      <span className="envelope-fold envelope-fold--bottom" />
      <span className="envelope-flap" />
      <span className="wax-seal"><span>✦</span></span>
    </span>
    <span className="envelope-name">Для {name}</span>
    <span className="envelope-hint">{openLabel}</span>
  </button>;
}
