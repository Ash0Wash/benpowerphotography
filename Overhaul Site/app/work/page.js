import EditorialIndexGrid from '../components/EditorialIndexGrid';

export const metadata = {
  title: 'Work',
  description:
    'Live music, portraits, street photography, and automotive work by Ben Power.',
};

const categories = [
  { href: '/work/concerts', title: 'Live', cover: '/images/concerts/cover.jpg' },
  { href: '/work/portraits', title: 'Portrait', cover: '/images/portraits/cover.jpg' },
  { href: '/work/street-photography', title: 'Street', cover: '/images/street-photography/cover.jpg' },
  { href: '/work/cars', title: 'Cars', cover: '/images/cars/cover.jpg' },
];

export default function Work() {
  return (
    <EditorialIndexGrid
      title="Work"
      items={categories}
      columns={2}
      alwaysShowLabels
    />
  );
}
