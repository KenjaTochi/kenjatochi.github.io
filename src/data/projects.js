// Set `featured: true` to show a project on the home page.
// Projects without an image use a simple initial placeholder card.
export const projects = [
  {
    title: 'Portfolio Website',
    year: '2026',
    description: 'Personal site showcasing projects, and contact info.',
    image: 'images/portfoliowebsite.webp',
    imageAvif: 'images/portfoliowebsite.avif',
    alt: 'Portfolio Website',
    link: 'https://github.com/KenjaTochi/kenjatochi.github.io',
    featured: true,
  },
  {
    title: 'Arms Race',
    year: '2025',
    description: '2D Smash-style fighter with UI systems and playable maps.',
    image: 'images/armsrace.png',
    alt: 'Arms Race Game',
    link: 'https://github.com/KenjaTochi/Arms-Race',
    featured: true,
  },
  {
    title: 'DustBlade',
    year: '2025',
    description: 'Top-down survival game featuring enemy AI and leveling.',
    image: 'images/dustblade.webp',
    imageAvif: 'images/dustblade.avif',
    alt: 'DustBlade Game',
    link: 'https://www.youtube.com/watch?v=0ZTXZ6Ei6yI&list',
    featured: true,
  },
  {
    title: 'Shopping Website',
    year: '2025',
    description: 'Node.js storefront with search, filters, and shopping cart.',
    image: 'images/shoppingwebsite.webp',
    imageAvif: 'images/shoppingwebsite.avif',
    alt: 'Shopping Website',
    link: 'https://github.com/KenjaTochi/Shopping-Website-Demo',
    featured: true,
  },
  {
    title: 'Cox 3D Prints',
    year: '2023',
    description: 'Designed Blender models and printed custom school projects.',
    image: 'images/3dprinter.webp',
    imageAvif: 'images/3dprinter.avif',
    alt: '3D Printing Projects',
    link: 'https://cox3dprints.com/',
    featured: true,
  },
  {
    title: 'Drone Flying',
    year: '2022',
    description: 'Recreational flying focused on aerial photography practice.',
    image: 'images/drone.webp',
    imageAvif: 'images/drone.avif',
    alt: 'Drone Flying',
    link: '',
    featured: true,
  },
  // Filler projects for the full /projects page — replace with real work.
  {
    title: 'Campus Course Planner',
    year: '2024',
    description:
      'Filler project: a scheduling tool for mapping out classes and degree requirements.',
    link: '',
  },
  {
    title: 'Game Jam Prototype',
    year: '2024',
    description:
      'Filler project: a small cooperative puzzle game built during a weekend game jam.',
    link: '',
  },
  {
    title: 'Automation Scripts',
    year: '2024',
    description:
      'Filler project: scripts for organizing files and automating repetitive tasks.',
    link: '',
  },
  {
    title: 'Portfolio Experiments',
    year: '2023',
    description:
      'Filler project: early layout and interaction prototypes that led to this website.',
    link: '',
  },
]

export const featuredProjects = projects.filter((project) => project.featured)
