import { useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO'
import FadeImage from '../components/FadeImage'

const photos = [
  { src: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&q=80', alt: 'Cave à vins' },
  { src: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=500&q=80', alt: 'Fromages et charcuteries' },
  { src: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=500&q=80', alt: 'Cave à bières' },
  { src: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=500&q=80', alt: 'Dégustation de vins' },
  { src: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a318?w=500&q=80', alt: 'Épicerie fine' },
  { src: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500&q=80', alt: 'Produits épicerie' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80', alt: 'Gastronomie française' },
  { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80', alt: 'Vins sélectionnés' },
  { src: 'https://images.unsplash.com/photo-1584736286279-5d85e3c5b13a?w=500&q=80', alt: 'Produits du terroir' },
  { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80', alt: 'Café et terroir' },
  { src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80', alt: 'Produits artisanaux' },
  { src: 'https://images.unsplash.com/photo-1533777324565-a040eb52facd?w=500&q=80', alt: 'Ambiance épicerie' },
]

export default function Galerie() {
  const [lightbox, setLightbox] = useState(null)

  const prev = () => setLightbox((l) => (l - 1 + photos.length) % photos.length)
  const next = () => setLightbox((l) => (l + 1) % photos.length)

  return (
    <>
      <SEO
        title="Galerie — Au 38 Paris 18ème"
        description="Découvrez Au 38 en images : épicerie fine, cave à vins, cave à bières et fromagerie dans le 18ème arrondissement de Paris."
      />

      {/* ── HERO ── */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{
          height: '45vh',
          backgroundImage:
            'url(https://images.unsplash.com/photo-1486297678162-eb2a19b0a318?w=1600&q=85&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-bois/60" />
        <div className="relative z-10 pb-16 pl-8 md:pl-16">
          <span className="label-tag text-or mb-3">Nos photos</span>
          <h1 className="font-display text-blanc italic text-7xl md:text-9xl leading-none">
            Galerie.
          </h1>
          <p className="font-serif italic text-blanc/60 text-xl mt-4">
            L'univers d'Au 38 en images
          </p>
        </div>
      </section>

      {/* ── GRILLE MASONRY ── */}
      <section className="bg-lin py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="masonry-grid">
            {photos.map((photo, i) => (
              <div
                key={i}
                className="masonry-item cursor-pointer group relative overflow-hidden"
                onClick={() => setLightbox(i)}
              >
                <FadeImage
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full"
                />
                <div className="absolute inset-0 bg-bois/0 group-hover:bg-bois/40 transition-all duration-400 flex items-center justify-center">
                  <span className="text-blanc opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-display italic text-lg">
                    ✦
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIGHTBOX ── */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-noir/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-5 right-6 text-blanc/60 hover:text-or text-3xl font-light transition-colors"
              onClick={() => setLightbox(null)}
              aria-label="Fermer"
            >
              ✕
            </button>

            <button
              className="absolute left-4 md:left-8 text-blanc/60 hover:text-or text-3xl transition-colors"
              onClick={(e) => { e.stopPropagation(); prev() }}
              aria-label="Précédent"
            >
              ‹
            </button>

            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              src={photos[lightbox].src.replace('w=500', 'w=1200')}
              alt={photos[lightbox].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              className="absolute right-4 md:right-8 text-blanc/60 hover:text-or text-3xl transition-colors"
              onClick={(e) => { e.stopPropagation(); next() }}
              aria-label="Suivant"
            >
              ›
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-blanc/40 font-sans text-xs tracking-wider">
              {lightbox + 1} / {photos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
