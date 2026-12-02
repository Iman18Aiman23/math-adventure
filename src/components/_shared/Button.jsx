import './DesignSystem.css';

export default function Button({ children, variant = 'primary', type = 'button', className = '', ...props }) {
  const variantClass = variant === 'primary' ? '' : `ds-button--${variant}`;
  return <button type={type} className={['ds-button', variantClass, className].filter(Boolean).join(' ')} {...props}>{children}</button>;
}
