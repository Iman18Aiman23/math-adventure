import { ArrowLeft } from 'lucide-react';
import useBrowserBack from '../hooks/useBrowserBack';

export default function BackButton({ onClick, style = {} }) {
  const handleBack = useBrowserBack(onClick);

  return (
    <button
      type="button"
      onClick={handleBack}
      style={{
        position: 'fixed',
        top: '12px',
        left: '12px',
        background: 'var(--ds-surface)',
        border: '2px solid var(--ds-border-subtle)',
        borderRadius: 'var(--ds-radius-pill)',
        width: 44,
        height: 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--ds-muted)',
        cursor: 'pointer',
        boxShadow: 'var(--ds-shadow-card)',
        transition: 'transform 0.12s',
        zIndex: 1000,
        flexShrink: 0,
        padding: 0,
        ...style,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <ArrowLeft size={24} />
    </button>
  );
}
