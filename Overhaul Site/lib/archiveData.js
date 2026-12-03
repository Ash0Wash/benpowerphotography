export const concerts = [
  { name: 'Steve Lacy @ Gallagher Square', slug: 'steve-lacy', cover: '/images/concerts/steve-lacy/9.webp', imgStyle: { objectPosition: 'center 44%' } },
  { name: 'glaive @ Observatory North Park', slug: 'glaive', cover: '/images/concerts/glaive/cover.webp' },
  { name: 'Tiffany Day @ Observatory North Park', slug: 'tiffany-day', cover: '/images/concerts/tiffany-day/cover.webp' },
  { name: 'Isabel LaRosa @ Pacific Electric', slug: 'isabel-larosa', cover: '/images/concerts/isabel-larosa/cover.webp', imgStyle: { objectPosition: 'center' } },
  { name: 'Ken Carson @ Gallagher Square', slug: 'ken-carson', cover: '/images/concerts/ken-carson/cover.webp', imgStyle: { objectPosition: 'center' } },
  { name: 'Bibi @ Sogang', slug: 'bibi-sogang', cover: '/images/concerts/bibi-sogang/cover.webp', imgStyle: { objectPosition: 'top' } },
  { name: 'Yena @ Sogang', slug: 'yena-sogang', cover: '/images/concerts/yena-sogang/cover.webp', imgStyle: { objectPosition: 'center 40%' } },
  { name: 'Maggie Lindemann & Ayleen Valentine', slug: 'maggie-lindemann', cover: '/images/concerts/maggie-lindemann/cover.webp' },
  { name: 'Snow Strippers @ SOMA', slug: 'snowstrippers', cover: '/images/concerts/snowstrippers/cover.jpg' },
  { name: 'PartyOf2 @ The Echo', slug: 'party', cover: '/images/concerts/party/cover.jpg' },
  { name: 'Ari Abdul & Ella Boh @ Soma', slug: 'ari', cover: '/images/concerts/ari/cover.jpg' },
  { name: 'Bladee & Ripsquadd @ Soma', slug: 'bladee', cover: '/images/concerts/bladee/cover.jpg' },
  { name: 'Malcolm Todd @ USD', slug: 'malcolm', cover: '/images/concerts/malcolm/cover.jpg' },
  { name: 'Cage the Elephant @ Ohana', slug: 'cte', cover: '/images/concerts/cte/cover.jpg' },
  { name: 'Wet Leg @ Ohana', slug: 'wetleg', cover: '/images/concerts/wetleg/cover.jpg' },
  { name: 'Skating Polly @ Ohana', slug: 'skatingp', cover: '/images/concerts/skatingp/cover.jpg' },
  { name: 'Hinds @ Ohana', slug: 'hinds', cover: '/images/concerts/hinds/cover.jpg' },
  { name: 'X Ambassadors @ HOB', slug: 'xambassadors', cover: '/images/concerts/xambassadors/cover.jpg' },
  { name: 'Panchiko @ SOMA', slug: 'panchiko', cover: '/images/concerts/panchiko/cover.jpg' },
  { name: 'aron! EP Release', slug: 'aron', cover: '/images/concerts/aron/cover.jpg' },
  { name: 'Turnover @ SOMA', slug: 'turnover', cover: '/images/concerts/turnover/cover.jpg' },
  { name: 'Underscores & Gabby Start', slug: 'underscores', cover: '/images/concerts/underscores/cover.jpg' },
  { name: 'Hope Tala & Alici', slug: 'hopetala', cover: '/images/concerts/hopetala/cover.jpg' },
  { name: 'Slowtide Backyard Show', slug: 'slowtide-backyard', cover: '/images/concerts/slowtide-backyard/cover.jpg' },
  { name: 'TPB Ole Music Fest', slug: 'tpb', cover: '/images/concerts/tpb/cover.jpg' },
  { name: 'Slowtide Big Blue Bash', slug: 'slowtide-bbb', cover: '/images/concerts/slowtide-bbb/cover.jpg' },
];

export const portraits = [
  { name: 'Kawai', slug: 'kawai', cover: '/images/portraits/kawai/cover.webp' },
  { name: 'Brooke', slug: 'brooke', cover: '/images/portraits/brooke/cover.jpg' },
  { name: 'Kendi', slug: 'kendi', cover: '/images/portraits/kendi/cover.jpg' },
  { name: 'Slowtide', slug: 'slowtide', cover: '/images/portraits/slowtide/cover.jpg' },
  { name: 'Newbury Park Prom 2024', slug: 'prom', cover: '/images/portraits/prom/cover.jpg' },
  { name: 'Animals', slug: 'animals', cover: '/images/portraits/animals/cover.jpg' },
];

export function getGalleryEntry(category, slug) {
  const list = category === 'concerts' ? concerts : portraits;
  const match = list.find((item) => item.slug === slug);
  if (match) return match;

  const fallbackTitle = slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  const ext = category === 'concerts' ? 'webp' : 'jpg';
  return { name: fallbackTitle, slug, cover: `/images/${category}/${slug}/cover.${ext}` };
}
