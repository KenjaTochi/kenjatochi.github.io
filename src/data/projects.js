// Set `featured: true` to show a project on the home page.
// Projects without an image use a simple initial placeholder card.
// Dates use YYYY-MM so they sort chronologically; `end: null` means Present.
const projectList = [
  {
    title: 'Portfolio Website',
    start: '2025-04',
    end: null,
    description: 'Personal site showcasing projects, and contact info.',
    image: 'images/portfoliowebsite.webp',
    imageAvif: 'images/portfoliowebsite.avif',
    alt: 'Portfolio Website',
    link: 'https://github.com/KenjaTochi/kenjatochi.github.io',
    featured: true,
  },
  {
    title: 'Arms Race',
    start: '2025-08',
    end: '2025-12',
    description: '2D Smash-style fighter with UI systems and playable maps.',
    image: 'images/armsrace.png',
    alt: 'Arms Race Game',
    link: 'https://github.com/KenjaTochi/Arms-Race',
    featured: true,
  },
  {
    title: 'DustBlade',
    start: '2025-08',
    end: '2026-12',
    description: 'Top-down survival game featuring enemy AI and leveling.',
    image: 'images/dustblade.webp',
    imageAvif: 'images/dustblade.avif',
    alt: 'DustBlade Game',
    link: 'https://www.youtube.com/watch?v=0ZTXZ6Ei6yI&list',
    featured: true,
  },
  {
    title: 'Shopping Website',
    start: '2025-06',
    end: '2025-07',
    description: 'Node.js storefront with search, filters, and shopping cart.',
    image: 'images/shoppingwebsite.webp',
    imageAvif: 'images/shoppingwebsite.avif',
    alt: 'Shopping Website',
    link: 'https://github.com/KenjaTochi/Shopping-Website-Demo',
    featured: true,
  },
  {
    title: 'Cox 3D Prints',
    start: '2023-01',
    end: null,
    description: 'Designed Blender models and printed custom school projects.',
    image: 'images/3dprinter.webp',
    imageAvif: 'images/3dprinter.avif',
    alt: '3D Printing Projects',
    link: 'https://cox3dprints.com/',
    featured: true,
  },
  {
    title: 'Drone Flying',
    start: '2023-05',
    end: '2027-08',
    description: 'Recreational flying focused on aerial photography practice.',
    image: 'images/drone.webp',
    imageAvif: 'images/drone.avif',
    alt: 'Drone Flying',
    link: '',
    featured: true,
  },
  {
    title: 'Lava Escape Demo',
    start: '2025-01',
    end: '2025-04',
    description: 'Blank',
    link: '',
  },
  {
    title: 'Unity Run Demo',
    start: '2025-01',
    end: '2025-01',
    description: 'Blank',
    link: '',
  },
  {
    title: 'My PC Setup',
    start: '2022-12',
    end: null,
    description: 'Blank',
    link: '',
  },
  {
    title: 'Calculator Solder Project',
    start: '2024-11',
    end: '2024-11',
    description: 'Blank',
    link: '',
  },
  {
    title: 'SGSC Logo Charm',
    start: '2023-01',
    end: '2024-07',
    description: 'Blank',
    link: '',
  },
  {
    title: 'LATTIS',
    start: '2026-05',
    end: '2026-07',
    description:
      'Python capstone project using YOLOv8 and BoT-SORT for real-time object detection.',
    link: '',
  },
]

// Full project page shows the newest start dates first.
export const projects = [...projectList].sort((a, b) =>
  b.start.localeCompare(a.start),
)

// Home page keeps its curated featured order.
export const featuredProjects = projectList.filter(
  (project) => project.featured,
)
