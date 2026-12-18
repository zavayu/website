export const projects = [
  {
    slug: 'snippet',
    name: 'snippet',
    description:
      'Local AI for the text on your screen. Select a passage, use a shortcut, and keep working with a small popup beside your work.',
    stack: 'Rust · Tauri · React · Ollama · Windows APIs',
    image: '/images/projects/snippet.webp',
    imageAlt: 'Snippet answering a question about selected text beside a browser article',
    github: 'https://github.com/zavayu/snippet',
    primaryLink: {
      label: 'Windows releases',
      url: 'https://github.com/zavayu/snippet/releases',
    },
    url: 'https://github.com/zavayu/snippet',
    overview: [
      {
        title: 'The idea',
        description:
          'Bring AI to the context you are already working in, instead of moving that context to another application.',
      },
      {
        title: 'The experience',
        description:
          'Explain, summarize, or refine selected text; ask about a screen capture; then continue the conversation in a compact popup.',
      },
      {
        title: 'Under the hood',
        description:
          'A Rust and Tauri desktop application connects Windows accessibility and OCR APIs with Ollama. React and TypeScript power the interface.',
      },
    ],
    imageWidth: 880,
    imageHeight: 740,
  },
  {
    slug: 'scope',
    name: 'Scope',
    description: 'A local inference debugger for GGUF models',
    stack: 'Rust · C++ · Typescript · Windows APIs',
    url: 'https://github.com/zavayu/scope',
    image: '/images/projects/scope.png',
    imageAlt: 'The Scope project, a local inference debugger for GGUF models',
    imageWidth: 1200,
    imageHeight: 775,
  },
  {
    slug: 'wtop',
    name: 'wtop',
    description:
      'An htop-inspired Windows terminal monitor for live system and process information.',
    stack: 'Rust · Windows APIs · Terminal UI',
    url: 'https://github.com/zavayu/wtop',
    image: '/images/projects/wtop.png',
    imageAlt: 'The wtop project, an htop-inspired Windows terminal monitor for live system and process information.',
    imageWidth: 1200,
    imageHeight: 775,
  },
  {
    slug: 'mllm-ipi',
    name: 'MLLM-IPI',
    description:
      'A local research pipeline for controlled experiments on image-based prompt injection attacks against multimodal language models.',
    stack: 'Python · Qwen-VL · SAM · Streamlit',
    url: 'https://github.com/zavayu/mllm-ipi',
  },
  {
    slug: 'harness-trace',
    name: 'Harness Trace',
    description:
      'Reconstructing agent sessions, turns, inference, and tool-call relationships from local JSONL traces.',
    stack: 'AI agents · Trace analysis · Developer tooling',
    url: 'https://github.com/zavayu/harness-trace',
  },
  {
    slug: 'aisle0',
    name: 'AIsle0',
    description:
      'Real-time aircraft turnaround inspection and coordination, built with agentic AI workflows.',
    stack: '1st place · American Airlines Track · TAMUhack 2026',
    url: 'https://github.com/sarvesh-tech/tamuhack26',
    image: '/images/projects/aisle0.jpg',
    imageAlt: 'The AIsle0 project, a real-time aircraft turnaround inspection and coordination tool.',
    imageWidth: 1200,
    imageHeight: 775,
  },
  {
    slug: 'creditmob',
    name: 'CreditMob',
    description:
      'A credit education companion with personalized roadmaps and recommendations for financial goals.',
    stack: 'React · TypeScript · Firebase · Gemini AI',
    url: 'https://github.com/zavayu/CreditMob',
    image: '/images/projects/creditmob.jpg',
    imageAlt: 'The CreditMob project, a credit education companion with personalized roadmaps and recommendations for financial goals.',
    imageWidth: 1200,
    imageHeight: 775,
  },
  {
    slug: 'tidaltamu',
    name: 'tidalTAMU website',
    description:
      'A public home for a community building with AI and machine learning. Events, hackathons, and club initiatives, all in one place.',
    stack: 'React · TypeScript · Vite · Tailwind CSS',
    image: '/images/projects/tidaltamu.webp',
    imageAlt:
      'The tidalTAMU website introducing its AI and machine learning community at Texas A&M',
    github: 'https://github.com/tidal-tamu/club-website',
    primaryLink: {
      label: 'Visit website',
      url: 'https://www.tidaltamu.com/',
    },
    url: 'https://www.tidaltamu.com/',
    imageWidth: 1440,
    imageHeight: 1000,
  },
  {
    slug: 'prodigypm',
    name: 'ProdigyPM',
    description:
      'A product management workspace for backlog planning, sprints, collaboration, and GitHub-aware insights.',
    stack: 'React · TypeScript · Node.js · MongoDB',
    url: 'https://github.com/zavayu/ProdigyPM',
    image: '/images/projects/prodigypm.jpg',
    imageAlt: 'The ProdigyPM project, a product management workspace for backlog planning, sprints, collaboration, and GitHub-aware insights.',
    imageWidth: 1200,
    imageHeight: 775,
  },
  {
    slug: 'tidaltamu-fall-2025',
    name: 'tidalTAMU Fall 2025',
    description: 'The event website for tidalTAMU’s Fall 2025 hackathon.',
    stack: 'TypeScript · Community · Event website',
    url: 'https://github.com/tidal-tamu/fall-2025',
  },
].map((project) => ({
  image: '/images/projects/default.svg',
  imageAlt: '',
  imageWidth: 1200,
  imageHeight: 775,
  showReadMore: true,
  ...project,
  github:
    project.github ??
    (project.url?.startsWith('https://github.com/') ? project.url : undefined),
}));
