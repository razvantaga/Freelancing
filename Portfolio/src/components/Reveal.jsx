import { useInView } from '../hooks/useInView.js'

// Animations run regardless of the system reduced-motion preference (explicit project decision)
const HIDDEN_CLASSES = {
  bottom: 'opacity-0 translate-y-8',
  top: 'opacity-0 -translate-y-8',
  left: 'opacity-0 -translate-x-8',
  right: 'opacity-0 translate-x-8',
  scale: 'opacity-0 scale-95',
  fade: 'opacity-0',
}

// Static class names so Tailwind can generate them
const DELAY_CLASSES = {
  0: 'delay-0',
  100: 'delay-100',
  200: 'delay-200',
  300: 'delay-300',
  400: 'delay-400',
  500: 'delay-500',
}

function Reveal({ as: Component = 'div', from = 'bottom', delay = 0, className = '', children, ...props }) {
  const [ref, isInView] = useInView()
  const hiddenClasses = HIDDEN_CLASSES[from] ?? HIDDEN_CLASSES.bottom
  const delayClass = DELAY_CLASSES[delay] ?? DELAY_CLASSES[0]

  return (
    <Component
      ref={ref}
      className={`transition-[opacity,translate,scale] duration-700 ease-out ${delayClass} ${
        isInView ? 'opacity-100' : hiddenClasses
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Reveal
