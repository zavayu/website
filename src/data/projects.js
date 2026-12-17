export const featuredProjects = [
  {
    slug: 'snippet',
    name: 'snippet',
    description:
      'Local AI for the text on your screen. Select a passage, use a shortcut, and keep working with a small popup beside your work.',
    stack: 'Rust · Tauri · React · Ollama · Windows APIs',
    image: '/images/projects/snippet.webp',
    imageAlt: 'Snippet answering a question about selected text beside a browser article',
    github: 'https://github.com/zavayu/snippet',
    link: {
      label: 'Windows releases',
      url: 'https://github.com/zavayu/snippet/releases',
    },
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
    slug: 'tidaltamu',
    name: 'tidalTAMU website',
    description:
      'A public home for a community building with AI and machine learning. Events, hackathons, and club initiatives, all in one place.',
    stack: 'React · TypeScript · Vite · Tailwind CSS',
    image: '/images/projects/tidaltamu.webp',
    imageAlt:
      'The tidalTAMU website introducing its AI and machine learning community at Texas A&M',
    github: 'https://github.com/tidal-tamu/club-website',
    link: {
      label: 'Visit website',
      url: 'https://www.tidaltamu.com/',
    },
    overview: [
      {
        title: 'The idea',
        description:
          'Give students a clear entry point to the club, its community, and the things it is organizing.',
      },
      {
        title: 'The experience',
        description:
          'Explore upcoming hackathons, find community activities and workshops, meet the team, and get involved.',
      },
      {
        title: 'Under the hood',
        description:
          'A React and TypeScript website built with Vite and Tailwind CSS. The public repository contains the source and contribution workflow.',
      },
    ],
    imageWidth: 1440,
    imageHeight: 1000,
  },
];

export const moreProjects = [
  {
    name: 'MLLM-IPI',
    description:
      'A local research pipeline for controlled experiments on image-based prompt injection attacks against multimodal language models.',
    stack: 'Python · Qwen-VL · SAM · Streamlit',
    url: 'https://github.com/zavayu/mllm-ipi',
  },
  {
    name: 'Harness Trace',
    description:
      'Reconstructing agent sessions, turns, inference, and tool-call relationships from local JSONL traces.',
    stack: 'AI agents · Trace analysis · Developer tooling',
    url: 'https://github.com/zavayu/harness-trace',
  },
  {
    name: 'wtop',
    description:
      'An htop-inspired Windows terminal monitor for live system and process information.',
    stack: 'Rust · Windows APIs · Terminal UI',
    url: 'https://github.com/zavayu/wtop',
  },
  {
    name: 'AIsle0',
    description:
      'Real-time aircraft turnaround inspection and coordination, built with agentic AI workflows.',
    stack: '1st place · American Airlines Track · TAMUhack 2026',
    url: 'https://github.com/sarvesh-tech/tamuhack26',
  },
  {
    name: 'CreditMob',
    description:
      'A credit education companion with personalized roadmaps and recommendations for financial goals.',
    stack: 'React · TypeScript · Firebase · Gemini AI',
    url: 'https://github.com/zavayu/CreditMob',
  },
  {
    name: 'ProdigyPM',
    description:
      'A product management workspace for backlog planning, sprints, collaboration, and GitHub-aware insights.',
    stack: 'React · TypeScript · Node.js · MongoDB',
    url: 'https://github.com/zavayu/ProdigyPM',
  },
  {
    name: 'tidalTAMU Fall 2025',
    description: 'The event website for tidalTAMU’s Fall 2025 hackathon.',
    stack: 'TypeScript · Community · Event website',
    url: 'https://github.com/tidal-tamu/fall-2025',
  },
];
