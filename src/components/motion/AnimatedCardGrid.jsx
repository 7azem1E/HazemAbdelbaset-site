import { motion, useReducedMotion } from 'framer-motion'
import { staggerContainer, reducedFadeIn, viewportOnce } from '../../utils/motion'

export default function AnimatedCardGrid({
  children,
  className = '',
  style = {},
  staggerFast = false,
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      style={style}
      variants={prefersReducedMotion ? reducedFadeIn : staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  )
}
