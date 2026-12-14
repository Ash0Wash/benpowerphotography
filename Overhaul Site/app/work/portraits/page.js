import EditorialIndexGrid from '../../components/EditorialIndexGrid';
import { portraits } from '../../../lib/archiveData';

export const metadata = {
  title: 'Portraits',
  description:
    'Portrait and editorial photography by Ben Power in Los Angeles and San Diego.',
};

export { portraits };

const UPPER_FRAMED_SLUGS = new Set(['kawai', 'animals']);

export default function Portraits() {
  const items = portraits.map((p) => {
    const imgStyle =
      p.imgStyle ||
      (UPPER_FRAMED_SLUGS.has(p.slug) ? { objectPosition: 'center 22%' } : undefined);

    return {
      href: `/work/portraits/${p.slug}`,
      title: p.name,
      cover: p.cover,
      imgStyle,
    };
  });

  return <EditorialIndexGrid title="Portrait" items={items} />;
}
