export const projects = [
  {
    slug: 'snippet',
    name: 'snippet',
    description:
      'Local AI for the text on your screen. Select a passage, use a shortcut, and keep working with a small popup beside your work.',
    stack: 'Rust · Tauri · Windows APIs · React + TypeScript · Ollama',
    image: '/images/projects/snippet.webp',
    imageAlt: 'A highlighted passage on the left and Snippet’s explanation in a popup on the right',
    github: 'https://github.com/zavayu/snippet',
    primaryLink: {
      label: 'Windows releases',
      url: 'https://github.com/zavayu/snippet/releases',
    },
    url: 'https://github.com/zavayu/snippet',
    imageWidth: 850,
    imageHeight: 548,
  },
  {
    slug: 'concord',
    name: 'Concord',
    description:
      'A distributed inference engine for consumer hardware',
    stack: 'Rust · C++ · llama.cpp · CUDA · Vulkan',
    url: 'https://github.com/zavayu/concord',
    image: '/images/projects/concord.webp',
    imageAlt: 'Illustration of an inference workload distributed across three computers',
  },
  {
    slug: 'scope',
    name: 'Scope',
    description: 'A local inference debugger for GGUF models',
    stack: 'Rust · C++ · llama.cpp · Vulkan · React + TypeScript',
    url: 'https://github.com/zavayu/scope',
    image: '/images/projects/scope.png',
    imageAlt: 'Scope’s inference debugger on a laptop display, showing how a token prediction changes across model layers',
    imageWidth: 1440,
    imageHeight: 900,
    imageFrame: 'laptop',
  },
  {
    slug: 'wtop',
    name: 'wtop',
    description:
      'An htop-inspired Windows terminal monitor for live system and process information.',
    stack: 'Rust · Win32 APIs · Ratatui',
    url: 'https://github.com/zavayu/wtop',
    image: '/images/projects/wtop.png',
    imageAlt: 'wtop terminal showing CPU, memory, GPU, network, and process activity',
    imageWidth: 1938,
    imageHeight: 1462,
    imagePosition: 'center top',
  },
  {
    slug: 'mllm-ipi',
    name: 'MLLM-IPI',
    description:
      'A local research pipeline for controlled experiments on image-based prompt injection attacks against multimodal language models.',
    stack: 'Python · PyTorch · Hugging Face Transformers · Qwen-VL · Streamlit',
    url: 'https://github.com/zavayu/mllm-ipi',
    image: '/images/projects/mllm-ipi.webp',
    imageAlt: 'An image containing hidden text is fed into a multimodal model',
  },
  {
    slug: 'harness-trace',
    name: 'Harness Trace',
    description:
      'Reconstructing agent sessions, turns, inference, and tool-call relationships from local JSONL traces.',
    stack: 'TypeScript · Node.js · React',
    url: 'https://github.com/zavayu/harness-trace',
    image: '/images/projects/harness-trace-cover.webp',
    imageAlt: 'Trace diagram showing a session leading to a turn with inference and tool call branches',
  },
  {
    slug: 'aisle0',
    name: 'AIsle0',
    description:
      'Real-time aircraft turnaround inspection and coordination, built with agentic AI workflows. Won first place in the American Airlines track at TAMUhack 2026.',
    stack: 'TypeScript · React · React Native (Expo) · Supabase Realtime · OpenAI API',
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
    stack: 'React · TypeScript · Firebase Auth & Firestore · Gemini API',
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
    stack: 'React · TypeScript · GSAP · Tailwind CSS',
    image: '/images/projects/tidaltamu.webp',
    imageAlt:
      'The tidalTAMU website introducing its AI and machine learning community at Texas A&M',
    github: 'https://github.com/tidal-tamu/club-website',
    primaryLink: {
      label: 'Visit website',
      url: 'https://www.tidaltamu.com/',
    },
    url: 'https://www.tidaltamu.com/',
    imageWidth: 1348,
    imageHeight: 870,
  },
  {
    slug: 'prodigypm',
    name: 'ProdigyPM',
    description:
      'A product management workspace for backlog planning, sprints, collaboration, and GitHub-aware insights.',
    stack: 'TypeScript · React · Node.js + Express · MongoDB · GitHub API',
    url: 'https://github.com/zavayu/ProdigyPM',
    image: '/images/projects/prodigypm.jpg',
    imageAlt: 'The ProdigyPM project, a product management workspace for backlog planning, sprints, collaboration, and GitHub-aware insights.',
    imageWidth: 1200,
    imageHeight: 775,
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
