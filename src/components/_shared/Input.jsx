import { forwardRef } from 'react';
import './DesignSystem.css';

const Input = forwardRef(function Input({ className = '', error = false, ...props }, ref) {
  return <input ref={ref} className={['ds-input', className].filter(Boolean).join(' ')} aria-invalid={error ? 'true' : undefined} {...props} />;
});

export default Input;
