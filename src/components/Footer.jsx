import { Link } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/selection', label: 'Sélection' },
  { to: '/galerie', label: 'Galerie' },
]

export default function Footer() {
  return (
    <footer className="bg-bois text-creme/65 pt-16 pb-8 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Col 1 — Brand */}
          <div>
            <p className="font-display text-3xl italic text-creme mb-1">Au 38</p>
            <p className="font-serif italic text-creme/45 text-lg">Épicerie Fine · Cave à Vins</p>
            <div className="w-10 h-px bg-or my-4" />
            <div className="font-sans text-sm text-creme/45 space-y-1">
              <p>38 [rue à compléter], 75018 Paris</p>
              <p>Paris 18ème arrondissement</p>
              <p className="mt-2">[Horaires à compléter]</p>
            </div>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-or mb-5">Navigation</p>
            <nav className="flex flex-col space-y-3">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="font-sans text-sm text-creme/50 hover:text-creme transition-colors duration-300"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3 — Services */}
          <div>
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-or mb-5">Services</p>
            <ul className="font-sans text-sm text-creme/50 space-y-2">
              <li>Livraison disponible</li>
              <li>Conseil personnalisé</li>
              <li>Dégustation sur place</li>
              <li>Courses rapides</li>
              <li>Paiement NFC & Pluxee</li>
            </ul>
          </div>
        </div>

        {/* Bas footer */}
        <div className="border-t border-creme/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="font-sans text-xs text-creme/25">© 2026 Au 38 · Paris 18ème</p>
          <span className="text-or/30 text-xs">✦</span>
          <p className="font-sans text-xs text-creme/25">Épicerie Fine · Cave à Vins · Fromagerie</p>
        </div>
      </div>
    </footer>
  )
}
