import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function MotionButton({
  children,
  to,
  href,
  onClick,
  className = '',
  style = {},
  variant = 'primary', // 'primary' or 'outline'
}) {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    fontFamily: "'Poppins', sans-serif",
    fontSize: '0.72rem',
    fontWeight: variant === 'primary' ? 600 : 400,
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    textDecoration: 'none',
    cursor: 'pointer',
    ...style,
  }

  // Handle subtle hover explicitly if needed, but framer motion `whileHover` is better
  const hoverProps = {
    whileHover: { y: -2, transition: { duration: 0.2 } },
    whileTap: { scale: 0.98 },
  }

  if (to) {
    return (
      <motion.div {...hoverProps} style={{ display: 'inline-block' }}>
        <Link to={to} className={className} style={baseStyle} onClick={onClick}>
          {children}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.div {...hoverProps} style={{ display: 'inline-block' }}>
        <a href={href} className={className} style={baseStyle} onClick={onClick}>
          {children}
        </a>
      </motion.div>
    )
  }

  return (
    <motion.button
      {...hoverProps}
      className={className}
      style={baseStyle}
      onClick={onClick}
    >
      {children}
    </motion.button>
  )
}
