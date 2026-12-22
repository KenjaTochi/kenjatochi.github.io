// Set `featured: true` to show a project on the home page.
// Projects without an image use a simple initial placeholder card.
// Dates use YYYY-MM so they sort chronologically; `end: null` means Present.
// Optional per-project overrides: links, tools, overview, challenges, outcome,
// gif, video. GIFs play once on hover after a short delay.
const PLACEHOLDER_GIF = 'images/project-preview.gif'

const projectList = [
  {
    title: 'Portfolio Website',
    start: '2025-04',
    end: null,
    description: 'Personal site showcasing projects, and contact info.',
    image: 'images/portfoliowebsite.webp',
    imageAvif: 'images/portfoliowebsite.avif',
    alt: 'Portfolio Website',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/KenjaTochi/kenjatochi.github.io',
      },
    ],
    featured: true,
  },
  {
    title: 'Arms Race',
    start: '2025-08',
    end: '2025-12',
    description: '2D Smash-style fighter with UI systems and playable maps.',
    image: 'images/armsrace.png',
    alt: 'Arms Race Game',
    links: [
      { label: 'GitHub', href: 'https://github.com/KenjaTochi/Arms-Race' },
    ],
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
    links: [
      {
        label: 'YouTube',
        href: 'https://www.youtube.com/watch?v=0ZTXZ6Ei6yI&list',
      },
    ],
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
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/KenjaTochi/Shopping-Website-Demo',
      },
    ],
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
    links: [{ label: 'Website', href: 'https://cox3dprints.com/' }],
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
    featured: true,
  },
  {
    title: 'Lava Escape Demo',
    start: '2025-01',
    end: '2025-04',
    description: 'Blank',
  },
  {
    title: 'Unity Run Demo',
    start: '2025-01',
    end: '2025-01',
    description: 'Blank',
  },
  {
    title: 'My PC Setup',
    start: '2022-12',
    end: null,
    description: 'Blank',
  },
  {
    title: 'Calculator Solder Project',
    start: '2024-11',
    end: '2024-11',
    description: 'Blank',
  },
  {
    title: 'SGSC Logo Charm',
    start: '2023-01',
    end: '2024-07',
    description: 'Blank',
  },
  {
    title: 'LATTIS',
    start: '2026-05',
    end: '2026-07',
    description:
      'Python capstone project using YOLOv8 and BoT-SORT for real-time object detection.',
  },
]

const toSlug = (title) =>
  title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const withDetails = projectList.map((project) => ({
  ...project,
  slug: toSlug(project.title),
  links: project.links ?? [],
  tools: project.tools ?? project.title.split(/\s+/),
  overview: project.overview ?? 'Blank',
  challenges: project.challenges ?? 'Blank',
  outcome: project.outcome ?? 'Blank',
  gif: project.gif ?? PLACEHOLDER_GIF,
}))

// Full project page shows the newest start dates first.
export const projects = [...withDetails].sort((a, b) =>
  b.start.localeCompare(a.start),
)

// Home page keeps its curated featured order.
export const featuredProjects = withDetails.filter(
  (project) => project.featured,
)

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug)
