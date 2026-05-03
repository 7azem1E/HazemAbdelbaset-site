import { motion } from 'framer-motion'

const variants = {
  initial: { opacity: 0 },
  enter:   { opacity: 1 },
  exit:    { opacity: 0, y: -8 },
}

export default function PageTransition({ children }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="enter"
      exit="exit"
      transition={{
        enter: { duration: 0.3, ease: 'easeOut' },
        exit:  { duration: 0.35, ease: 'easeIn' },
        duration: 0.3,
        ease: 'easeOut',
      }}
    >
      {children}
    </motion.div>
  )
}
