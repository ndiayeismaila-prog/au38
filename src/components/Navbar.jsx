import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/selection', label: 'Sélection' },
  { to: '/galerie', label: 'Galerie' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 h-16 z-50 flex items-center justify-between px-6 transition-all duration-400 ${
          scrolled
            ? 'bg-blanc/97 backdrop-blur-md border-b border-lin/50 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          className="w-8 h-8 flex flex-col justify-center gap-1.5 md:hidden"
        >
          <span className={`block h-px w-full transition-colors duration-300 ${scrolled ? 'bg-bois' : 'bg-blanc'}`} />
          <span className={`block h-px w-2/3 transition-colors duration-300 ${scrolled ? 'bg-bois' : 'bg-blanc'}`} />
          <span className={`block h-px w-full transition-colors duration-300 ${scrolled ? 'bg-bois' : 'bg-blanc'}`} />
        </button>

        {/* Logo centre */}
        <Link
          to="/"
          className={`absolute left-1/2 -translate-x-1/2 font-display text-xl italic transition-colors duration-300 ${
            scrolled ? 'text-bordeaux' : 'text-blanc'
          }`}
        >
          Au 38
        </Link>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-8 ml-auto">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`font-sans text-sm tracking-wide transition-colors duration-300 ${
                scrolled
                  ? 'text-texte-moyen hover:text-bordeaux'
                  : 'text-blanc/80 hover:text-blanc'
              } ${location.pathname === to ? (scrolled ? 'text-bordeaux' : 'text-blanc') : ''}`}
            >
              {label}
            </Link>
          ))}
          <Link
            to="/"
            className={`font-sans text-sm tracking-[0.12em] uppercase px-5 py-2.5 transition-all duration-300 ${
              scrolled
                ? 'bg-bordeaux text-blanc hover:bg-bordeaux-clair'
                : 'border border-blanc/60 text-blanc hover:bg-blanc hover:text-bois'
            }`}
          >
            Nous trouver
          </Link>
        </nav>

        {/* Spacer mobile right */}
        <div className="w-8 md:hidden" />
      </header>

      {/* Overlay mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{
              background: 'rgba(44, 26, 14, 0.98)',
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(184,148,58,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(184,148,58,0.05) 0%, transparent 50%)',
            }}
            onClick={() => setMenuOpen(false)}
          >
            {/* Close */}
            <button
              className="absolute top-5 right-6 text-creme/60 hover:text-or text-2xl font-light transition-colors"
              onClick={() => setMenuOpen(false)}
              aria-label="Fermer"
            >
              ✕
            </button>

            <nav className="flex flex-col items-center gap-8">
              {links.map(({ to, label }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  <Link
                    to={to}
                    className="font-display text-5xl italic text-creme/90 hover:text-or transition-colors duration-300 block"
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute bottom-12 text-center"
            >
              <span className="label-tag text-or/60">38 Paris · 18ème</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
