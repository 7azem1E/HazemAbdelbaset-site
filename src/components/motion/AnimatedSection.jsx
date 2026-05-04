import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, reducedFadeIn, viewportOnce } from '../../utils/motion'

export default function AnimatedSection({
  children,
  className = '',
  style = {},
  id,
  delay = 0,
}) {
  const prefersReducedMotion = useReducedMotion()

  const variant = prefersReducedMotion ? reducedFadeIn : fadeUp
  const customVariant = {
    ...variant,
    visible: {
      ...variant.visible,
      transition: {
        ...variant.visible.transition,
        delay,
      },
    },
  }

  return (
    <motion.section
      id={id}
      className={className}
      style={style}
      variants={customVariant}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.section>
  )
}
