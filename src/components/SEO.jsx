import { Helmet } from 'react-helmet-async'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'GroceryStore',
  name: 'Au 38',
  description:
    'Épicerie fine, cave à vins, cave à bières et fromagerie au cœur du 18ème arrondissement de Paris. Produits du terroir, vins de vignerons indépendants, fromages affinés, saucissons rares et bières artisanales. Conseil personnalisé et dégustation œnologique sur place.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '38, rue à compléter',
    addressLocality: 'Paris',
    postalCode: '75018',
    addressCountry: 'FR',
  },
  priceRange: '€€',
}

export default function SEO({ title, description }) {
  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  )
}
