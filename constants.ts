import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'crypto-fintech',
    title: '课件研究所',
    category: '电商教育平台',
    year: '2025.02-2026.02',
    image: '/images/project1.png',
    description: 'A next-generation decentralized finance dashboard visualizing complex blockchain data.',
    challenge: 'Users found existing DeFi dashboards overwhelming and cluttered. The challenge was to simplify millions of data points into a coherent, dark-mode first interface.',
    solution: 'We implemented a modular widget system with WebGL data visualization. The color palette uses high-contrast neons against deep slate to ensure readability in low-light trading environments.',
    tags: ['Figma', 'AE', 'UI&PM', 'Xmind']
  },
  {
    id: 'fashion-ecommerce',
    title: '艾特校园圈',
    category: '校园社交互动平台',
    year: '2024.06-2024.12',
    image: '/images/project2.jpg',
    description: 'An immersive shopping experience for a high-end streetwear brand.',
    challenge: 'The brand needed a website that felt like an art gallery rather than a shop. Standard grid layouts were forbidden.',
    solution: 'Created a horizontal scroll experience with parallax depth. Product details reveal themselves only on user interaction to maintain visual purity.',
    tags: ['Figma', 'AE', 'Stripe']
  },
  {
    id: 'ai-dashboard',
    title: 'SYNTH MIND',
    category: 'SAAS PLATFORM',
    year: '2023',
    image: '/images/project3.jpg',
    description: 'Control panel for managing large language model fine-tuning processes.',
    challenge: 'Visualizing neural network training progress in real-time without performance lag.',
    solution: 'Used canvas-based rendering for graphs and a "glassmorphism" UI style to layer information density effectively.',
    tags: ['Vue', 'Python', 'TensorFlow']
  },
  {
    id: 'museum-ar',
    title: 'ANCIENT ECHO',
    category: 'AR EXPERIENCE',
    year: '2022',
    image: '/images/project4.jpg',
    description: 'Augmented reality guide for the National History Museum.',
    challenge: 'Connecting physical artifacts with digital storytelling in a dimly lit museum environment.',
    solution: 'Developed a high-contrast AR overlay system that recognizes object boundaries and projects neon wireframe histories.',
    tags: ['Unity', 'ARKit', 'C#']
  },
  {
    id: 'game-design',
    title: 'VOID RACE',
    category: 'GAME DESIGN',
    year: '2023',
    image: '/images/project5.jpg',
    description: 'A futuristic racing game with neon aesthetics and physics-based gameplay.',
    challenge: 'Creating a responsive control system that works across multiple devices while maintaining visual fidelity.',
    solution: 'Implemented a hybrid control scheme with customizable input mappings and optimized shader performance for smooth 60fps gameplay.',
    tags: ['Unity', 'C#', 'Shader Graph', 'ProBuilder']
  },
  {
    id: 'education-platform',
    title: 'LEARNSPACE',
    category: 'EDUCATION',
    year: '2024',
    image: '/images/project6.jpg',
    description: 'Interactive learning platform for STEM education with gamified elements.',
    challenge: 'Engaging students in complex topics while adapting to different learning styles.',
    solution: 'Designed a modular curriculum system with adaptive difficulty and real-time progress tracking.',
    tags: ['React', 'Firebase', 'Three.js', 'Framer Motion']
  },
  {
    id: 'health-tech',
    title: 'VITAL PULSE',
    category: 'HEALTH TECH',
    year: '2023',
    image: '/images/project7.jpg',
    description: 'Wearable integration platform for health monitoring and analytics.',
    challenge: 'Simplifying complex health data into actionable insights for users.',
    solution: 'Created an intuitive dashboard with visual data storytelling and personalized health recommendations.',
    tags: ['React Native', 'Node.js', 'MongoDB', 'AWS']
  },
  {
    id: 'creativity-app',
    title: 'CREATIVE STUDIO',
    category: 'DESIGN TOOL',
    year: '2024',
    image: '/images/project8.jpg',
    description: 'AI-powered design tool for creating interactive prototypes and mockups.',
    challenge: 'Streamlining the design-to-development workflow for teams.',
    solution: 'Built an intuitive interface with drag-and-drop functionality and real-time collaboration features.',
    tags: ['React', 'Figma API', 'Framer Motion', 'Next.js']
  },
  {
    id: 'sustainability-app',
    title: 'GREEN FOOTPRINT',
    category: 'SUSTAINABILITY',
    year: '2024',
    image: '/images/project9.jpg',
    description: 'Carbon footprint tracking app with actionable sustainability tips.',
    challenge: 'Making sustainability tracking engaging and accessible for everyday users.',
    solution: 'Gamified the carbon tracking experience with rewards and community challenges, using intuitive data visualization.',
    tags: ['React', 'Firebase', 'Chart.js', 'Tailwind CSS']
  },
  {
    id: 'metaverse-experience',
    title: 'NOVA VERSE',
    category: 'METAVERSE',
    year: '2023',
    image: '/images/project10.jpg',
    description: 'Immersive metaverse platform for virtual events and collaboration.',
    challenge: 'Creating a seamless and scalable virtual environment that supports thousands of concurrent users.',
    solution: 'Built on Web3 technologies with optimized 3D rendering and real-time communication systems.',
    tags: ['Three.js', 'Web3.js', 'Socket.io', 'WebGL']
  }
];

export const SKILLS = [
  'FIGMA', 'REACT', 'THREE.JS', 'FRAMER MOTION', 'BLENDER', 
  'UI DESIGN', 'UX RESEARCH', 'PROTOTYPING', 'CINEMA 4D', 
  'TYPESCRIPT', 'TAILWIND CSS', 'AFTER EFFECTS'
];
