export const translations = {
  en: {
    greeting: 'Hi',
    intro: 'I am a',
    job: 'programmer who is always eager to learn new things',
    enjoy:
      'and adapt to new challenges. In my free time, I enjoy coding and catching up ',
    next: 'on sleep to stay refreshed and productive.',
    footer: '© 2024 Chiran. All rights reserved.',
  },
  es: {
    greeting: 'Hola',
    intro: 'Soy un',
    job: 'programador que siempre está ansioso por aprender cosas nuevas',
    enjoy:
      'y adaptarse a nuevos desafíos. En mi tiempo libre, disfruto programar y ponerme al día con el sueño para mantenerme fresco y productivo.',
    next: '',
    footer: '© 2024 Su Empresa. Todos los derechos reservados.',
  },
  fr: {
    greeting: 'Salut',
    intro: 'Je suis un',
    job: 'programmeur toujours désireux d’apprendre de nouvelles choses',
    enjoy:
      'et de s’adapter à de nouveaux défis. Pendant mon temps libre, j’aime coder et rattraper le sommeil pour rester frais et productif.',
    next: '',
    footer: '© 2024 Votre Entreprise. Tous droits réservés.',
  },
  ne: {
    greeting: 'नमस्ते',
    intro: 'म एक',
    job: 'प्रोग्रामर हुँ जो सधैं नयाँ कुरा सिक्न उत्सुक हुन्छ',
    enjoy:
      'र नयाँ चुनौतीहरूको अनुकूलन गर्न सक्छ। मेरो फुर्सदको समयमा, म कोडिङ गर्न र ताजा र उत्पादक रहनको लागि निद्रा पूरा गर्न रमाउँछु।',
    next: '',
    footer: '© 2024 तपाईंको कम्पनी। सबै अधिकार सुरक्षित।',
  },
}

export const TYPEWRITER_WORDS = ['Developer', 'Gamer', 'Programmer', 'Coder']
export const ROTATE_ADJECTIVES = ['nerdy', 'simple', 'passionate', 'adaptive', 'fun']

export const PROJECT_CATEGORIES = [
  { id: 'programming', label: 'Programming' },
  { id: 'graphic-design', label: 'Graphic design' },
  { id: '3d-design', label: '3D design' },
  { id: 'video-editing', label: 'Video editing' },
]

/** Programming & code projects (shown on Home + My work → Programming). */
export const defaultPortfolioProjects = [
  {
    id: 'prog-skillshowcase',
    title: 'SkillShowcase',
    subtitle: 'React · Full-stack style demos · Deployed on Vercel',
    description:
      'Portfolio-style showcase with technical expertise sections and interactive demo areas—similar to modern skill dashboards.',
    bullets: [
      'Structured like a production app: clear sections for skills and interactive samples.',
      'Live deployment: fast global delivery on Vercel.',
    ],
    href: 'https://fullstackskillshowcase.vercel.app/',
    image: '/programmingThumnail/fullstackshowcase.png',
    category: 'programming',
  },
  {
    id: 'prog-payment-go',
    title: 'Payment Transaction System',
    subtitle: '2024 · Go (Gin) · PostgreSQL · Redis · Clean Architecture',
    description:
      'Production-focused wallet backend emphasizing security, scalability, and maintainable layering.',
    bullets: [
      'JWT authentication, role-based access, and Redis-backed rate limiting.',
      'Async worker for notifications; strict clean-architecture module boundaries.',
    ],
    href: 'https://github.com/Xiran23/Payment-Transaction-System-GO-',
    image: '/projects/task.png',
    category: 'programming',
  },
  {
    id: 'prog-office-django',
    title: 'Office Management System',
    subtitle: '2024 · Django REST Framework · Backend API',
    description: 'REST API for office operations with a focus on clean, production-ready code structure.',
    bullets: [
      'Scalable endpoints for core office workflows.',
      'Django project layout suited for growth and team collaboration.',
    ],
    href: 'https://github.com/Xiran23/Office_management_systems',
    image: '/projects/port.png',
    category: 'programming',
  },
  {
    id: 'prog-cinemate',
    title: 'Cinemate (Movie Discovery)',
    subtitle: '2024 · React · Tailwind CSS · TMDB API',
    description: 'Modern movie discovery with live data, search, and detailed information views.',
    bullets: [
      'Real-time fetching from TMDB with responsive layouts.',
      'Search, browse, and drill into titles with a polished UI.',
    ],
    href: 'https://github.com/Xiran23/Cinemate',
    image: '/programmingThumnail/moviewebsite.png',
    category: 'programming',
  },
  {
    id: 'prog-nepal-election',
    title: 'Nepal Election Visualizer',
    subtitle: '2024 · React · Tailwind CSS · Data visualization',
    description:
      'Interactive national election view with custom SVG regions, party legends, and dashboard-style panels.',
    bullets: [
      'Custom SVG map and constituency interaction patterns.',
      'Charts and key-race highlights aligned with a modern dashboard aesthetic.',
    ],
    href: 'https://nepal-election-frontend.vercel.app/',
    image: '/programmingThumnail/Nepalelctions.png',
    category: 'programming',
  },
]

/** Folder under `public/` (name matches your disk folder). */
const GRAPHIC_DESIGN_PUBLIC_FOLDER = 'graphic desing'

/**
 * Public URL for a file inside `public/graphic desing/`.
 * Encodes spaces and special characters for the browser.
 */
export function graphicDesignAssetSrc(filename) {
  return encodeURI(`/${GRAPHIC_DESIGN_PUBLIC_FOLDER}/${filename}`)
}

function humanizeGraphicFilename(filename) {
  const base = filename.replace(/\.[^.]+$/i, '').trim()
  if (!base) return 'Graphic design'
  return base.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ')
}

/**
 * Files in `public/graphic desing/`. When you add images there, append the filename here.
 */
export const GRAPHIC_DESIGN_FILENAMES = [
  '3dcar.png',
  '3dcar1.png',
  '3dcar2.png',
  '3dcar3.png',
  '3dguitar.png',
  '3drooms.png',
  'image3-01.jpg',
  'lOWPOLY.png',
  'Midea-Ad_Midea-Ad.png',
  'mt2.png',
  'photomanipulation.png',
  'poster.jpg',
  'romss.png',
  'secondmt2-01.jpg',
  'sfdguitar.png',
  'side agnesl.png',
  'sideive.png',
  'Untitled-1-01.jpg',
  'Untitled-1.png',
  'Untitleokkkd.png',
]

/** Auto-built graphic-design portfolio items (shown under My work → Graphic design). */
export const graphicDesignProjects = GRAPHIC_DESIGN_FILENAMES.map((file, i) => {
  const src = graphicDesignAssetSrc(file)
  return {
    id: `graphic-design-file-${i}`,
    title: humanizeGraphicFilename(file),
    description: 'Graphic design work from my gallery.',
    href: src,
    image: src,
    category: 'graphic-design',
  }
})

export const circleLinks = [
  { href: '#', img: '/uploads/apple.png' },
  { href: 'https://www.instagram.com/thapachiran22/', img: '/uploads/instagram.png' },
  { href: 'https://www.facebook.com/chiran.thapa.7777/', img: '/uploads/facebook.png' },
  {
    href: 'https://www.figma.com/files/team/1230445873532944563/user/1230445864127681422?fuid=1230445864127681422',
    img: '/uploads/figma.png',
  },
  { href: '#', img: '/uploads/google.png' },
  { href: '#', img: '/uploads/messenger.png' },
  { href: '#', img: '/uploads/reddit.png' },
  { href: '#', img: '/uploads/snap.png' },
  { href: '#', img: '/uploads/Social Icons-16.png' },
  { href: '#', img: '/uploads/spoti.png' },
  { href: '#', img: '/uploads/telegram.png' },
  { href: 'https://www.twitch.tv/chiran22', img: '/uploads/twitch.png' },
  { href: '#', img: '/uploads/whatsapp.png' },
  { href: '#', img: '/uploads/x.png' },
  { href: 'https://www.youtube.com/channel/UCCH7ZKPIIUOkMIPvCsKbg9A', img: '/uploads/yt.png' },
]

export const techRow = [
  '/uploads/python.svg',
  '/uploads/django.svg',
  '/uploads/java-4.svg',
  '/uploads/icons8-sqlite-50.png',
  '/uploads/react-2.svg',
  '/uploads/jquery-2.svg',
  '/uploads/tailwindcss.svg',
  '/uploads/java-4.svg',
]

export const blogPosts = [
  {
    id: 'b1',
    title: 'Building responsive UIs with React',
    date: '2024-03-12',
    excerpt: 'Notes on structuring components, CSS, and testing layouts across screen sizes.',
  },
  {
    id: 'b2',
    title: 'From Figma to production',
    date: '2024-02-01',
    excerpt: 'A short workflow for turning design specs into accessible, maintainable front-end code.',
  },
  {
    id: 'b3',
    title: 'Learning in public',
    date: '2024-01-15',
    excerpt: 'Why sharing progress—even small wins—helps you learn faster and meet collaborators.',
  },
]
