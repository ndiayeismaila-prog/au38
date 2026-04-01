// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

export default function FloatingCTA() {
  return (
    <motion.a
      href="tel:+33100000000"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-50 bg-bordeaux text-blanc font-sans text-xs tracking-wider uppercase px-5 py-3 shadow-lg shadow-bordeaux/25 hover:bg-bordeaux-clair transition-all duration-300 hover:-translate-y-0.5"
    >
      Livraison
    </motion.a>
  )
}
