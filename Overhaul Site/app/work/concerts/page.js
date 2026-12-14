import EditorialIndexGrid from '../../components/EditorialIndexGrid';
import { concerts } from '../../../lib/archiveData';

export const metadata = {
  title: 'Live',
  description:
    'Live concert photography by Ben Power in Los Angeles and San Diego.',
};

export { concerts };

const PORTRAIT_COVER_SLUGS = new Set([
  'glaive',
  'isabel-larosa',
  'malcolm',
  'panchiko',
  'turnover',
  'underscores',
]);

function splitShowTitle(name) {
  const atIndex = name.indexOf(' @ ');
  if (atIndex === -1) return { title: name, meta: null };
  return {
    title: name.slice(0, atIndex),
    meta: `@ ${name.slice(atIndex + 3)}`,
  };
}

export default function Concerts() {
  const items = concerts.map((c) => {
    const { title, meta } = splitShowTitle(c.name);
    const imgStyle =
      c.imgStyle ||
      (PORTRAIT_COVER_SLUGS.has(c.slug) ? { objectPosition: 'center 25%' } : undefined);

    return {
      href: `/work/concerts/${c.slug}`,
      title,
      meta,
      alt: c.name,
      cover: c.cover,
      imgStyle,
    };
  });

  return <EditorialIndexGrid title="Live" items={items} />;
}
