import './DesignSystem.css';

export default function Badge({ children, tone = 'neutral', className = '' }) {
  const toneClass = tone === 'neutral' ? '' : `ds-badge--${tone}`;
  return <span className={['ds-badge', toneClass, className].filter(Boolean).join(' ')}>{children}</span>;
}
