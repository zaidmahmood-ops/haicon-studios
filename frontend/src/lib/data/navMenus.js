import turqoiseshirt from '../../assets/aqua-tee.jpg';

export const navMenus = {
  collections: {
    maxWidth: '680px',
    columns: [
      {
        title: 'Featured',
        links: [
          { text: 'New Arrivals', href: '/our-collection' },
          { text: 'Hot Drops', href: '/shop?tag=hot' },
          { text: 'Bestsellers', href: '/shop?sort=bestsellers' },
          { text: 'Shop All', href: '/shop' },
        ],
      },
      {
        title: 'Shop by Piece',
        links: [
          { text: 'Hoodies', href: '/shop?cat=hoodies' },
          { text: 'Sweatshirts', href: '/shop?cat=sweatshirts' },
          { text: 'Tees', href: '/shop?cat=tees' },
          { text: 'Bottoms', href: '/shop?cat=bottoms' },
          { text: 'Accessories', href: '/shop?cat=accessories' },
        ],
      },
      {
        title: 'By Archetype',
        links: [
          { text: 'The Architect', href: '/our-collection?archetype=architect' },
          { text: 'The Observer', href: '/our-collection?archetype=observer' },
          { text: 'The Catalyst', href: '/our-collection?archetype=catalyst' },
          { text: 'The Stoic', href: '/our-collection?archetype=stoic' },
          { text: 'View All Archetypes', href: '/our-collection' },
        ],
      },
    ],
    image: turqoiseshirt,
    alt: 'Haicon Studios Collection',
  },
  'special-offers': {
    maxWidth: '520px',
    columns: [
      {
        title: 'Current Offers',
        links: [
          { text: 'Hot Drops', href: '/special-offers' },
          { text: 'Seasonal Sale', href: '/special-offers?type=sale' },
          { text: 'Bundle Deals', href: '/special-offers?type=bundles' },
          { text: 'Last Chance', href: '/special-offers?type=last-chance' },
        ],
      },
      {
        title: 'Member & Drops',
        links: [
          { text: 'Early Access', href: '/special-offers?type=early-access' },
          { text: 'Archive Pieces', href: '/our-collection?archive=true' },
          { text: 'Free Shipping', href: '/special-offers?type=free-shipping' },
        ],
      },
    ],
    image: turqoiseshirt,
    alt: 'Haicon Studios Special Offers',
  },
};