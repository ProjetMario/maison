import property from './property.json';

export type Language = 'fr' | 'en';
export const price = (lang: Language = 'fr') => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { style: 'currency', currency: property.currency, maximumFractionDigits: 0 }).format(property.price);
export const pathKey = (path: string) => path === '/' ? '/' : `/${path.split('/').filter(Boolean).join('/')}/`;
export const absoluteUrl = (path: string) => new URL(path, property.origin).href;
export const indexable = process.env.SITE_INDEXABLE === 'true' || (process.env.SITE_INDEXABLE !== 'false' && process.env.CONTEXT === 'production');
export const contentBatch = Math.min(3, Math.max(0, Number(process.env.CONTENT_BATCH ?? '1') || 0));

export const pages: Record<string, { title: string; description: string; label: string }> = {
  '/': { title: `Maison à vendre avec vue sur le lac du Bourget à Voglans`, description: `À Voglans, maison de ${property.area} m² avec vue sur le lac du Bourget, ${property.bedrooms} chambres, piscine chauffée et trois terrasses. ${price()} en vente directe. DPE ${property.dpe}, GES ${property.ges}.`, label: 'La maison' },
  '/maison-vue-lac-bourget/': { title: `Prix et caractéristiques | Maison de ${property.area} m² à Voglans`, description: `Les propriétaires proposent cette maison de ${property.area} m² à ${price()}. Retrouvez le détail des pièces, le garage double, le DPE ${property.dpe} et le GES ${property.ges}.`, label: 'Prix et caractéristiques' },
  '/description/': { title: `Photos des intérieurs | Maison à Voglans, ${property.bedrooms} chambres`, description: `Le séjour et la cuisine ouverte donnent sur le lac du Bourget. Découvrez en photos les ${property.bedrooms} chambres du rez-de-chaussée, dont une suite parentale.`, label: 'Photos des intérieurs' },
  '/localisation/': { title: `Localisation à Voglans | Carte et accès à la maison`, description: `Situez la maison au ${property.street} à Voglans, entre Aix-les-Bains et Chambéry. Consultez la carte et préparez votre trajet en Savoie.`, label: 'Localisation à Voglans' },
  '/les-exterieurs/': { title: `Piscine et terrasses | Maison avec jardin à Voglans`, description: `Découvrez en photos la piscine au sel chauffée, la terrasse en bois et le jardin. Deux autres terrasses sont orientées au sud et au nord.`, label: 'Piscine et terrasses' },
  '/les-points-forts-faibles/': { title: `Atouts et points à vérifier avant la visite à Voglans`, description: `Vue sur le lac, piscine, escaliers, vis-à-vis et bruit de la circulation. Les propriétaires expliquent les points à vérifier sur place avant de se décider.`, label: 'Points clés' },
  '/video/': { title: `Visite en vidéo | Maison avec vue sur le lac du Bourget`, description: `Regardez la vidéo de la maison à Voglans filmée par les propriétaires. Retrouvez aussi les photos des pièces et des terrasses avant de venir sur place.`, label: 'Visite en vidéo' },
  '/contact/': { title: `Organiser une visite | Maison à vendre à Voglans`, description: `Appelez directement les propriétaires pour visiter la maison à Voglans, poser vos questions sur le bien et convenir d’un rendez-vous. Vente à ${price()}.`, label: 'Organiser une visite' },
  '/guides/': { title: `Acheter à Voglans | Guides pour préparer votre visite`, description: `Comment apprécier la vue sur le lac, comparer les terrasses ou lire le DPE ? Nos guides vous aident à préparer vos questions avant de visiter la maison.`, label: 'Guides' },
  '/en/': { title: `Lake-view house for sale in Voglans, Savoie | ${price('en')}`, description: `${property.area} m² contemporary house with ${property.bedrooms} bedrooms, heated pool and double garage. Views of Lac du Bourget. ${price('en')}, French DPE ${property.dpe}. Private sale.`, label: 'The house' },
  '/en/location/': { title: 'Voglans, Savoie: location of the lake-view house for sale', description: 'Find the house in Voglans between Chambéry and Aix-les-Bains. Address, local resources and practical advice for planning your visit.', label: 'Location' },
  '/en/viewing/': { title: 'Arrange a viewing in Voglans | Lake-view house buyer guide', description: 'Prepare your viewing of this house overlooking Lac du Bourget: layout, outdoor spaces, documents and questions to discuss with the owners.', label: 'Viewing guide' },
  '/en/contact/': { title: 'Contact the owners | House for sale near Lac du Bourget', description: `Contact the owners directly to arrange a viewing in Voglans, Savoie. Asking price ${price('en')}, ${property.area} m², ${property.bedrooms} bedrooms, French DPE ${property.dpe}.`, label: 'Contact' },
};

const translations = [
  ['/', '/en/'], ['/localisation/', '/en/location/'], ['/contact/', '/en/contact/'],
  ['/guides/preparer-visite-maison-voglans/', '/en/viewing/'],
];
export function alternatives(path: string) {
  const pair = translations.find((paths) => paths.includes(pathKey(path)));
  if (!pair || (pair[0].startsWith('/guides/') && contentBatch < 3)) return [];
  return [{ lang: 'fr', path: pair[0] }, { lang: 'en', path: pair[1] }, { lang: 'x-default', path: pair[0] }];
}
