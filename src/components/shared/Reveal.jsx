import { useScrollReveal } from '../../hooks/useScrollReveal';
import { getStaggerStyle } from '../../lib/animations';

const VARIANT_CLASSES = {
  up: 'reveal-fade-up',
  'fade-up': 'reveal-fade-up',
  'slide-up': 'reveal-slide-up',
  down: 'reveal-down',
  left: 'reveal-left',
  right: 'reveal-right',
  scale: 'reveal-scale',
  fade: 'reveal-fade',
};

export default function Reveal({
  children,
  variant = 'up',
  delayIndex = 0,
  stepMs = 75,
  baseDelayMs = 0,
  className = '',
  as: Component = 'div',
}) {
  const { ref, isVisible } = useScrollReveal();
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.up;
  const style =
    delayIndex > 0 || baseDelayMs > 0
      ? getStaggerStyle(delayIndex, stepMs, baseDelayMs)
      : undefined;

  return (
    <Component
      ref={ref}
      style={style}
      className={`reveal ${variantClass} ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </Component>
  );
}
