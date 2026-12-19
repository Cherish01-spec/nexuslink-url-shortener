export default function PaperButton({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`paper-btn paper-btn--${variant} ${className}`.trim()}
      {...props}
    >
      {/* Physical stacked cardstock layers beneath the top face */}
      <span className="paper-btn__layer paper-btn__layer--bottom" aria-hidden="true" />
      <span className="paper-btn__layer paper-btn__layer--mid" aria-hidden="true" />
      <span className="paper-btn__face" aria-hidden="true" />
      <span className="paper-btn__content">{children}</span>
    </button>
  );
}
