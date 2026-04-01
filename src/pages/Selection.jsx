import { useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import FadeImage from '../components/FadeImage'

const tabs = [
  { id: 'vins', label: 'Vins' },
  { id: 'bieres', label: 'Bières' },
  { id: 'fromages', label: 'Fromages & Charcuteries' },
  { id: 'epicerie', label: 'Épicerie Fine' },
  { id: 'tout', label: 'Tout' },
]

const vinsRouges = [
  { nom: 'Bordeaux Château Maison', desc: 'Tanins soyeux, notes de fruits rouges', prix: '19€' },
  { nom: 'Bourgogne Pinot Noir', desc: 'Finesse et élégance, terroir bourguignon', prix: '24€' },
  { nom: 'Côtes du Rhône', desc: 'Grenache & Syrah, épicé et généreux', prix: '15€' },
  { nom: 'Vin naturel du vigneron', desc: 'Biodynamique, sans sulfites ajoutés', prix: '18€' },
]

const vinsBlancs = [
  { nom: 'Chablis Premier Cru', desc: 'Minéralité, fraîcheur, notes florales', prix: '28€' },
  { nom: 'Sancerre', desc: 'Loire, Sauvignon Blanc, vif et élégant', prix: '22€' },
  { nom: 'Alsace Riesling', desc: 'Sec et délicat, fruits blancs et citrus', prix: '16€' },
]

const champagnes = [
  { nom: 'Champagne Brut NV', desc: 'Assemblage élégant, bulle fine et persistante', prix: '35€' },
  { nom: 'Crémant d\'Alsace', desc: 'Alternative raffinée, fraîcheur et finesse', prix: '18€' },
]

const bieres = [
  { nom: 'IPA artisanale française', desc: 'Houblonnée, amère, agrumes et résine', prix: '5€' },
  { nom: 'Stout irlandais', desc: 'Corps intense, café et chocolat noir', prix: '5.50€' },
  { nom: 'Blanche belge', desc: 'Légère et épicée, coriandre et orange', prix: '4.50€' },
  { nom: 'Bière ambrée de Paris', desc: 'Brassée localement, caramel et malt', prix: '5€' },
  { nom: 'Session IPA', desc: 'Légère et fruitée, idéale pour l\'apéro', prix: '4€' },
  { nom: 'Saison belge', desc: 'Complexe et épicée, levure expressive', prix: '5.50€' },
]

const fromages = [
  { nom: 'Comté 24 mois', desc: 'Affiné en cave, notes de noisette et de fruit sec' },
  { nom: 'Brie de Meaux AOP', desc: 'Crémeux et doux, croûte fleurie délicate' },
  { nom: 'Ossau-Iraty', desc: 'Basque fermier, texture fondante et douce' },
  { nom: 'Saint-Nectaire fermier', desc: 'Auvergne, saveur terreuse et champignonnée' },
  { nom: 'Roquefort AOP', desc: 'Caractère affirmé, bleu intense et crémeux' },
]

const charcuteries = [
  { nom: 'Saucisson sec artisanal', desc: 'Sélection de saucissons rarissimes, séchage traditionnel' },
  { nom: 'Jambon de pays', desc: 'Affiné en cave, tranché à la coupe' },
  { nom: 'Chorizo ibérique', desc: 'Pimenton fumé, séché lentement' },
  { nom: 'Rosette de Lyon', desc: 'Charcuterie lyonnaise d\'excellence' },
]

const epicerie = [
  {
    img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&q=80',
    nom: 'Moutardes à l\'ancienne',
    desc: 'Collection de moutardes aromatisées aux herbes, truffes, et épices rares',
  },
  {
    img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80',
    nom: 'Épices du monde',
    desc: 'Safran, sumac, ras el hanout, mélanges rares introuvables en grande surface',
  },
  {
    img: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400&q=80',
    nom: 'Confiseries d\'antan',
    desc: 'Sucettes en chocolat mythiques, bonbons artisanaux, biscuits de terroir',
  },
  {
    img: 'https://images.unsplash.com/photo-1534483509719-3feaee7c30da?w=400&q=80',
    nom: 'Conserves artisanales',
    desc: 'Terrines, rillettes, confits et légumes préparés selon les traditions régionales',
  },
]

function WineLine({ nom, desc, prix }) {
  return (
    <div className="flex justify-between items-baseline py-4 border-b border-lin last:border-0 group cursor-default">
      <div>
        <h4 className="font-sans font-medium text-bois group-hover:text-bordeaux transition-colors duration-300">
          {nom}
        </h4>
        <p className="font-serif italic text-xs text-texte-clair mt-0.5">{desc}</p>
      </div>
      <span className="font-display text-xl text-or ml-8 shrink-0">{prix}</span>
    </div>
  )
}

function FromageCard({ nom, desc }) {
  return (
    <div className="border border-lin bg-blanc p-5 group hover:border-or/40 transition-colors duration-300">
      <h4 className="font-display text-lg italic text-bois group-hover:text-bordeaux transition-colors mb-1">
        {nom}
      </h4>
      <p className="font-serif italic text-sm text-texte-clair leading-relaxed">{desc}</p>
      <p className="font-sans text-xs text-or mt-3 tracking-wide">Prix à la coupe · Conseil sur place</p>
    </div>
  )
}

function EpicerieCard({ img, nom, desc }) {
  return (
    <div className="bg-blanc border border-lin overflow-hidden group">
      <FadeImage src={img} alt={nom} className="h-44 group-hover:scale-105 transition-transform duration-500" />
      <div className="p-5">
        <h4 className="font-display text-lg italic text-bois mb-1">{nom}</h4>
        <p className="font-sans text-sm text-texte-moyen leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}

export default function Selection() {
  const [activeTab, setActiveTab] = useState('vins')

  return (
    <>
      <SEO
        title="Notre Sélection — Au 38 Paris 18ème"
        description="Découvrez la sélection Au 38 : vins de vignerons indépendants, bières artisanales, fromages affinés, charcuteries et épicerie fine."
      />

      {/* ── HERO ── */}
      <section
        className="relative flex items-end overflow-hidden"
        style={{
          height: '55vh',
          backgroundImage:
            'url(https://images.unsplash.com/photo-1474722883778-792e7990302f?w=1600&q=85&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-bois/70" />
        <div className="relative z-10 pb-16 pl-8 md:pl-16">
          <span className="label-tag text-or mb-3">Notre sélection</span>
          <h1 className="font-display text-blanc italic text-7xl md:text-9xl leading-none">
            Notre<br />
            <span className="text-or">Sélection</span>
          </h1>
          <p className="font-serif italic text-blanc/60 text-xl mt-4">
            Produits du terroir · Découvertes · Authentique
          </p>
        </div>
      </section>

      {/* ── ONGLETS ── */}
      <div className="sticky top-16 z-30 bg-creme border-b border-lin">
        <div className="max-w-5xl mx-auto px-4 flex gap-0 overflow-x-auto scrollbar-none">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`font-sans font-medium text-sm px-5 py-4 whitespace-nowrap transition-colors duration-200 border-b-2 ${
                activeTab === tab.id
                  ? 'border-bordeaux text-bordeaux'
                  : 'border-transparent text-texte-moyen hover:text-bordeaux'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── CONTENU ── */}
      <div className="bg-blanc min-h-screen">

        {/* VINS */}
        {(activeTab === 'vins' || activeTab === 'tout') && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            id="vins"
            className="max-w-3xl mx-auto py-12 px-6"
          >
            <div className="etiquette-border etiquette-border-blanc mb-10 text-center"
              style={{ border: '1px solid rgba(184,148,58,0.3)', padding: '24px', position: 'relative' }}
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blanc px-3 text-or text-xs">✦</div>
              <p className="font-serif italic text-bois text-lg">
                Une sélection de vins de terroir, de vignerons indépendants — du vin qui a une âme.
              </p>
            </div>

            {/* Rouges */}
            <div className="mb-10">
              <div className="flex items-center gap-4 mb-6">
                <h3 className="font-display text-2xl italic text-bordeaux shrink-0">Vins Rouges</h3>
                <div className="flex-1 h-px bg-lin" />
              </div>
              {vinsRouges.map((v) => <WineLine key={v.nom} {...v} />)}
            </div>

            {/* Blancs */}
            <div className="mb-10">
              <div className="flex items-center gap-4 mb-6">
                <h3 className="font-display text-2xl italic text-bordeaux shrink-0">Vins Blancs</h3>
                <div className="flex-1 h-px bg-lin" />
              </div>
              {vinsBlancs.map((v) => <WineLine key={v.nom} {...v} />)}
            </div>

            {/* Champagnes */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <h3 className="font-display text-2xl italic text-bordeaux shrink-0">Champagnes & Crémants</h3>
                <div className="flex-1 h-px bg-lin" />
              </div>
              {champagnes.map((v) => <WineLine key={v.nom} {...v} />)}
            </div>
          </motion.div>
        )}

        {/* BIÈRES */}
        {(activeTab === 'bieres' || activeTab === 'tout') && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            id="bieres"
            className="max-w-3xl mx-auto py-12 px-6"
          >
            <div className="flex items-center gap-4 mb-2">
              <span className="label-tag">Cave à Bières</span>
            </div>
            <h2 className="font-display text-4xl italic text-bois mb-8">Artisanales & du Monde</h2>
            {bieres.map((b) => <WineLine key={b.nom} {...b} />)}
          </motion.div>
        )}

        {/* FROMAGES & CHARCUTERIES */}
        {(activeTab === 'fromages' || activeTab === 'tout') && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            id="fromages"
            className="max-w-5xl mx-auto py-12 px-6"
          >
            <div className="mb-10">
              <span className="label-tag mb-2">Fromagerie</span>
              <h2 className="font-display text-4xl italic text-bois mb-6">Fromages Affinés</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {fromages.map((f) => <FromageCard key={f.nom} {...f} />)}
              </div>
            </div>

            <div className="mt-12">
              <span className="label-tag mb-2">Charcuterie</span>
              <h2 className="font-display text-4xl italic text-bois mb-6">Saucissons & Charcuteries</h2>
              <p className="font-serif italic text-bordeaux text-lg mb-6">
                Un choix de saucissons rarement vu — sélectionnés avec passion pour les amateurs de vrais produits.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {charcuteries.map((c) => <FromageCard key={c.nom} {...c} />)}
              </div>
            </div>
          </motion.div>
        )}

        {/* ÉPICERIE FINE */}
        {(activeTab === 'epicerie' || activeTab === 'tout') && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            id="epicerie"
            className="max-w-5xl mx-auto py-12 px-6"
          >
            <span className="label-tag mb-2">Épicerie Fine</span>
            <h2 className="font-display text-4xl italic text-bois mb-2">Produits Introuvables Ailleurs</h2>
            <p className="font-serif italic text-texte-clair mb-8">
              Moutardes aromatisées, épices rares, confiseries d'antan, conserves artisanales...
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {epicerie.map((e) => <EpicerieCard key={e.nom} {...e} />)}
            </div>
          </motion.div>
        )}
      </div>
    </>
  )
}
