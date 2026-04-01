import { useEffect } from 'react'
import { Link } from 'react-router-dom'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import FadeImage from '../components/FadeImage'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: 'easeOut', delay },
})

const univers = [
  {
    img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80&fit=crop',
    title: 'Cave à Vins',
    sub: 'Terroir & vignerons indépendants',
    items: ['Vins français & étrangers', 'Champagnes & crémants', 'Dégustation œnologique'],
    anchor: '/selection#vins',
  },
  {
    img: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400&q=80&fit=crop',
    title: 'Cave à Bières',
    sub: 'Artisanales & du monde',
    items: ['Bières artisanales françaises', 'Sélection internationale', 'Renouvellement saisonnier'],
    anchor: '/selection#bieres',
  },
  {
    img: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400&q=80&fit=crop',
    title: 'Fromagerie & Charcuterie',
    sub: 'Terroir & affiné avec soin',
    items: ['Fromages affinés', 'Saucissons rares', 'Charcuteries de qualité'],
    anchor: '/selection#fromages',
  },
  {
    img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&q=80&fit=crop',
    title: 'Épicerie Fine',
    sub: 'Produits introuvables ailleurs',
    items: ['Moutardes aromatisées', 'Épices & condiments rares', 'Confiseries d\'antan'],
    anchor: '/selection#epicerie',
  },
]

const avis = [
  {
    text: 'Un vrai paradis pour les amateurs de bons produits. Les conseils sur les vins sont excellents et les saucissons introuvables ailleurs.',
    author: 'Marie-Claire D.',
  },
  {
    text: "L'épicerie de quartier comme on n'en fait plus. Des produits rares, une ambiance chaleureuse et des prix honnêtes.",
    author: 'Pierre L.',
  },
  {
    text: 'Je viens chaque semaine pour mes fromages et mes vins. L\'accueil est toujours chaleureux et les conseils précieux.',
    author: 'Sophie M.',
  },
]

export default function Home() {
  useEffect(() => {
    const imgs = ['https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1600&q=85&fit=crop']
    imgs.forEach((u) => { const i = new Image(); i.src = u })
  }, [])

  return (
    <>
      <SEO
        title="Au 38 — Épicerie Fine · Cave à Vins & Bières · Paris 18ème"
        description="Épicerie fine, cave à vins, cave à bières et fromagerie au cœur du 18ème arrondissement de Paris. Produits du terroir, conseil personnalisé et dégustation œnologique."
      />

      {/* ── HERO ── */}
      <section
        className="relative h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1600&q=85&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-bois/65" />

        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          <motion.div {...fadeUp(0.1)} className="w-px h-16 bg-or/40 mx-auto mb-8" />

          <motion.span {...fadeUp(0.2)} className="label-tag text-center mb-4">
            Épicerie Fine · Cave à Vins · Paris 18ème
          </motion.span>

          <motion.h1
            {...fadeUp(0.35)}
            className="font-display text-blanc italic text-5xl md:text-7xl lg:text-8xl leading-tight mb-4"
          >
            Le Paradis de la<br />Gastronomie Française
          </motion.h1>

          <motion.p
            {...fadeUp(0.5)}
            className="font-serif italic text-blanc/70 text-xl mb-6"
          >
            Vins, bières, fromages, charcuteries — produits du terroir et d'ailleurs
          </motion.p>

          <motion.div {...fadeUp(0.6)} className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-px bg-or/50" />
            <span className="text-or text-xs">✦</span>
            <div className="w-16 h-px bg-or/50" />
          </motion.div>

          <motion.div {...fadeUp(0.7)}>
            <Link to="/selection" className="btn-outline-light">
              Découvrir notre sélection
            </Link>
          </motion.div>

          <motion.div {...fadeUp(0.8)} className="w-px h-16 bg-or/40 mx-auto mt-8" />
        </div>

        {/* Flèche scroll */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* ── IDENTITÉ ── */}
      <section className="bg-creme py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Texte */}
          <div>
            <span className="label-tag mb-4">Notre histoire</span>
            <h2 className="font-display text-bois italic text-5xl md:text-6xl leading-tight mb-4">
              Inclassable.<br />Et fier de l'être.
            </h2>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-or" />
              <span className="text-or text-xs">✦</span>
              <div className="w-12 h-px bg-or" />
            </div>
            <p className="font-serif italic text-bordeaux text-xl leading-relaxed mb-4">
              À la fois épicerie fine, cave à vins, cave à bières et fromagerie — ici c'est le paradis de la gastronomie.
            </p>
            <p className="font-sans text-texte-moyen leading-relaxed mb-6">
              Depuis des années, Au 38 est une adresse de référence dans le 18ème pour tous les amateurs de bons produits. Vins de terroir, saucissons rares, fromages affinés, bières artisanales du monde entier — et toujours quelqu'un de bon conseil pour vous guider.
            </p>
            <Link to="/selection" className="btn-outline-bordeaux inline-block mt-2">
              Notre sélection
            </Link>
          </div>

          {/* Images */}
          <div className="grid grid-cols-2 gap-3">
            <FadeImage
              src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&q=85&fit=crop"
              alt="Cave à vins Au 38"
              className="h-72"
            />
            <FadeImage
              src="https://images.unsplash.com/photo-1452195100486-9cc805987862?w=500&q=85&fit=crop"
              alt="Fromages et charcuteries"
              className="h-48 mt-10"
            />
            <FadeImage
              src="https://images.unsplash.com/photo-1486297678162-eb2a19b0a318?w=900&q=85&fit=crop"
              alt="Épicerie fine Au 38"
              className="col-span-2 h-40"
            />
          </div>
        </div>
      </section>

      {/* ── UNIVERS PRODUITS ── */}
      <section className="bg-bois text-blanc py-24 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="label-tag text-or text-center block mb-4">Nos univers</span>
            <h2 className="font-display text-blanc italic text-5xl md:text-7xl mb-4">
              Notre Sélection
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-px bg-or/40" />
              <span className="text-or text-xs">✦</span>
              <div className="w-16 h-px bg-or/40" />
            </div>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-4 gap-6">
            {univers.map((u) => (
              <div key={u.title} className="bg-ardoise border-t-2 border-or overflow-hidden">
                <FadeImage
                  src={u.img}
                  alt={u.title}
                  className="h-48"
                />
                <div className="p-6">
                  <h3 className="font-display text-xl italic text-blanc mb-2">{u.title}</h3>
                  <p className="font-serif italic text-blanc/50 text-sm mb-3">{u.sub}</p>
                  <ul className="text-xs text-blanc/60 space-y-1 mb-4">
                    {u.items.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                  <Link
                    to={u.anchor}
                    className="text-or text-xs tracking-wider uppercase hover:text-or-clair transition-colors"
                  >
                    Explorer →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DÉGUSTATION ── */}
      <section className="bg-creme py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-tag mb-4">Sur place</span>
            <h2 className="font-display text-bois italic text-5xl md:text-6xl mb-4">
              Dégustation<br />Œnologique
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-px bg-or" />
              <span className="text-or text-xs">✦</span>
              <div className="w-16 h-px bg-or" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Texte */}
            <div className="etiquette-border etiquette-border-creme">
              <p className="font-serif italic text-bois text-xl leading-relaxed mb-4">
                Vous ne savez pas quoi choisir ? Ne vous inquiétez pas — ici il y a toujours quelqu'un de bon conseil pour vous guider selon vos goûts.
              </p>
              <p className="font-sans text-texte-moyen text-sm leading-relaxed mb-6">
                Venez déguster nos vins et bières sélectionnés avec soin. Chaque bouteille raconte une histoire — celle d'un vigneron passionné, d'un terroir unique.
              </p>
              <Link to="/" className="btn-bordeaux inline-block">
                Nous rendre visite
              </Link>
            </div>

            {/* Image */}
            <FadeImage
              src="https://images.unsplash.com/photo-1474722883778-792e7990302f?w=500&q=85&fit=crop"
              alt="Dégustation œnologique"
              className="h-72"
            />
          </div>
        </div>
      </section>

      {/* ── SERVICES & INFOS ── */}
      <section className="bg-lin py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-bois italic text-5xl text-center mb-12">
            Infos Pratiques
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-blanc p-8 border-t-2 border-or">
              <h3 className="font-display text-xl text-bois italic mb-4">Services</h3>
              <ul className="font-sans text-sm text-texte-moyen space-y-2">
                <li>✅ Livraison disponible</li>
                <li>✅ Courses rapides</li>
                <li>✅ Conseil personnalisé</li>
                <li>✅ Dégustation œnologique</li>
                <li>✅ Produits du terroir</li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-blanc p-8 border-t-2 border-or">
              <h3 className="font-display text-xl text-bois italic mb-4">Pratique</h3>
              <ul className="font-sans text-sm text-texte-moyen space-y-2">
                <li>✅ Entrée fauteuil roulant</li>
                <li>✅ Parking adapté</li>
                <li>✅ Cartes crédit/débit</li>
                <li>✅ Paiements NFC mobile</li>
                <li>✅ Pluxee accepté</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-blanc p-8 border-t-2 border-or">
              <h3 className="font-display text-xl text-bois italic mb-4">Notre promesse</h3>
              <ul className="font-sans text-sm text-texte-moyen space-y-2">
                <li>✦ Sélection minutieuse</li>
                <li>✦ Produits authentiques</li>
                <li>✦ Conseil honnête</li>
                <li>✦ Prix justes</li>
                <li>✦ Découvertes garanties</li>
              </ul>
            </div>
          </div>

          {/* Bandeau bas */}
          <div className="bg-bois p-8 mt-8">
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto text-center">
              <div>
                <p className="font-display text-2xl text-or italic mb-2">Trouvez-nous</p>
                <p className="font-sans text-blanc/60 text-sm">38 [rue à compléter], Paris 18ème</p>
                <p className="font-sans text-blanc/60 text-sm">Métro à proximité</p>
              </div>
              <div>
                <p className="font-display text-2xl text-or italic mb-2">Horaires</p>
                <p className="font-sans text-blanc/60 text-sm">[À compléter avec les vrais horaires]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── AVIS ── */}
      <section className="bg-blanc py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-bois italic text-5xl mb-12 text-center">
            Ce qu'ils disent
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {avis.map((a) => (
              <div
                key={a.author}
                className="bg-creme p-7 border border-lin etiquette-border-creme relative"
                style={{ border: '1px solid rgba(184,148,58,0.3)', padding: '28px', position: 'relative' }}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-creme px-3 text-or text-xs">✦</div>
                <div className="text-or mb-3 text-sm">★★★★★</div>
                <p className="font-serif italic text-texte-moyen leading-relaxed mb-5 text-sm">
                  "{a.text}"
                </p>
                <footer className="flex items-center gap-3">
                  <div className="w-6 h-px bg-or" />
                  <span className="font-sans text-xs text-texte-clair">{a.author}</span>
                </footer>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
