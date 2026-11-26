import { aiTools, categories } from '../data/aiTools';
import { aiModels } from '../data/aiModels';

const rawSiteUrl = (process.env.NEXT_PUBLIC_APP_URL || '').trim().replace(/\/$/, '');
const isPlaceholderUrl =
  !rawSiteUrl ||
  rawSiteUrl.includes('your-domain.com') ||
  rawSiteUrl.includes('example.com');

export const SITE_URL = isPlaceholderUrl ? 'https://rayix-ai.vercel.app' : rawSiteUrl;
export const LAST_VERIFIED_DATE = '2026-11-26';
export const LAST_VERIFIED_LABEL = 'November 26, 2026';

export function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

let _cachedUniqueTools = null;

export function getUniqueTools() {
  if (_cachedUniqueTools) return _cachedUniqueTools;

  const map = new Map();
  for (const tool of aiTools) {
    const slug = slugify(tool.name);
    if (!slug) continue;
    if (!map.has(slug)) {
      map.set(slug, {
        ...tool,
        slug,
        allCategories: [tool.category],
      });
    } else {
      const existing = map.get(slug);
      if (!existing.allCategories.includes(tool.category)) {
        existing.allCategories.push(tool.category);
      }
      if (tool.tags?.length) {
        existing.tags = Array.from(new Set([...(existing.tags || []), ...tool.tags]));
      }
      if (!existing.featured && tool.featured) {
        existing.featured = true;
      }
    }
  }
  _cachedUniqueTools = Array.from(map.values());
  return _cachedUniqueTools;
}

export function getToolBySlug(slug) {
  return getUniqueTools().find((t) => t.slug === slug) || null;
}

export function getRelatedTools(tool, limit = 6) {
  if (!tool) return [];
  const all = getUniqueTools();
  return all
    .filter((t) => t.slug !== tool.slug)
    .map((t) => {
      let score = 0;
      if (t.category === tool.category) score += 4;
      const sharedTags = (t.tags || []).filter((tag) => (tool.tags || []).includes(tag)).length;
      score += sharedTags * 2;
      if (t.free === tool.free) score += 1;
      if (t.featured) score += 1;
      return { tool: t, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.tool);
}

const PLATFORM_HINTS = [
  { match: ['ide', 'vscode', 'cli', 'terminal', 'local', 'on-device'], label: 'Desktop / Local / IDE' },
  { match: ['mobile', 'ios', 'android'], label: 'Web & Mobile Apps' },
  { match: ['api', 'sdk', 'proxy', 'gateway'], label: 'Web & Developer API' },
  { match: ['browser', 'chrome', 'extension'], label: 'Web Browser / Extension' },
];

export function getToolDetailProfile(tool) {
  const tags = (tool.tags || []).map((t) => t.toLowerCase());
  const descLower = (tool.description || '').toLowerCase();

  let platforms = ['Web Browser'];
  for (const hint of PLATFORM_HINTS) {
    if (hint.match.some((m) => tags.includes(m) || descLower.includes(m))) {
      platforms.push(hint.label);
    }
  }
  platforms = Array.from(new Set(platforms));

  const features = [
    `${tool.category} workflow support`,
    tool.free ? 'Free plan or free tier available' : 'Paid subscription or usage-based plan',
    ...(tool.tags || []).slice(0, 4).map((t) => `${t.replace(/-/g, ' ')} capability`),
  ];

  const useCases = [
    `Primary use in ${tool.category} projects`,
    ...(tool.tags || []).slice(0, 3).map((t) => `Teams and individuals needing ${t.replace(/-/g, ' ')}`),
  ];

  const pros = [
    tool.free ? 'Includes free access or free tier for evaluation' : 'Dedicated commercial product for specialized workflows',
    `Categorized under ${tool.category} with verified official link`,
    tool.featured ? 'Highlighted in Rayix AI core directory' : `Focused feature set for ${tool.category}`,
  ];

  const cons = [
    tool.free ? 'Free tiers typically enforce usage limits or quotas' : 'Requires a paid plan or API billing for full access',
    'Pricing, model limits, and terms may change — verify on the official website before subscribing',
  ];

  const qa = [
    {
      q: `What is ${tool.name}?`,
      a: `${tool.name} is an AI tool in the ${tool.category} category. ${tool.description}`,
    },
    {
      q: `Is ${tool.name} free to use?`,
      a: tool.free
        ? `Yes, ${tool.name} offers a free tier or free access option. Check the official website (${tool.url}) for current free plan limits and paid upgrades.`
        : `${tool.name} is listed as a paid tool or requires a paid subscription/API credits. Check the official website (${tool.url}) for current pricing plans or trial availability.`,
    },
    {
      q: `What are the best alternatives to ${tool.name}?`,
      a: `You can explore verified alternatives to ${tool.name} in the ${tool.category} category on Rayix AI, including both free and paid options listed below.`,
    },
  ];

  return {
    platforms,
    features,
    useCases,
    pros,
    cons,
    qa,
    pricingLabel: tool.free ? 'Free tier / Freemium (check official site for limits)' : 'Paid / Commercial (check official site for plans)',
    lastVerified: LAST_VERIFIED_LABEL,
  };
}

export const AI_TOOL_CATEGORY_PAGES = {
  free: {
    slug: 'free',
    title: 'Best Free AI Tools Online',
    metaTitle: 'Best Free AI Tools Online (Verified Directory) | Rayix AI',
    metaDescription: 'Explore verified free AI tools across chatbots, coding, image generation, writing, research, and productivity. Updated directory with direct official links.',
    h1: 'Best Free AI Tools Online',
    intro: 'Browse AI tools that offer a free plan, open-source self-hosting, or free browser access—filtered directly from the Rayix AI database.',
    directAnswer: 'The most widely used free AI tools include ChatGPT, Claude, Gemini, Perplexity AI, GitHub Copilot Free / Cursor Free, NotebookLM, Canva AI, and open-weight models like Llama and DeepSeek. Rayix AI tracks free-tier availability across 36 categories so you can compare options before creating an account.',
    filterFn: (t) => Boolean(t.free),
    keywords: 'best free AI tools, free AI tools online, free AI software, free ChatGPT alternatives',
    faq: [
      { q: 'Which AI tools are completely free to start?', a: 'Tools like ChatGPT, Claude, Gemini, Perplexity AI, NotebookLM, and Rayix AI browser utilities provide free tiers without upfront payment.' },
      { q: 'Are open-source AI tools free?', a: 'Open-weight models and open-source tools like Stable Diffusion, Llama 3, and Ollama are free to run on your own hardware or compatible cloud hosts.' },
    ],
  },
  'image-generators': {
    slug: 'image-generators',
    title: 'AI Image Generators',
    metaTitle: 'Best AI Image Generators (Free & Paid) | Rayix AI',
    metaDescription: 'Compare top AI image generators including Midjourney, FLUX, Stable Diffusion, DALL-E 3, Ideogram, and Adobe Firefly in the Rayix AI directory.',
    h1: 'Best AI Image Generators',
    intro: 'Discover text-to-image, design, upscaling, and typography-focused AI image generators—complete with free tier indicators and prompt builder links.',
    directAnswer: 'Leading AI image generators include Midjourney (photorealistic and artistic aesthetics), FLUX.1 (open-weight realism and prompt adherence), Ideogram (reliable text rendering in images), Adobe Firefly (commercially licensed training data), and Stable Diffusion (local customization).',
    filterFn: (t) => t.category === 'Image Generation',
    keywords: 'AI image generators, best AI art generator, free AI image generator, Midjourney alternatives',
    faq: [
      { q: 'Which AI image generator is best for text inside images?', a: 'Ideogram and FLUX models excel at rendering legible typography, logos, and poster text inside generated images.' },
      { q: 'Which AI image generators offer a free tier?', a: 'Adobe Firefly, Ideogram, Leonardo AI, Bing Image Creator, and open-weight Stable Diffusion / FLUX setups provide free image generation options.' },
    ],
  },
  'video-generators': {
    slug: 'video-generators',
    title: 'AI Video Generators',
    metaTitle: 'Best AI Video Generators (Text-to-Video & Editors) | Rayix AI',
    metaDescription: 'Compare leading AI video generators including Sora, Runway Gen-3, Kling AI, Luma Dream Machine, HeyGen, and Descript.',
    h1: 'Best AI Video Generators',
    intro: 'Compare text-to-video models, AI avatar presenters, and automated video editing platforms for creators, filmmakers, and marketing teams.',
    directAnswer: 'Top AI video generators include Runway Gen-3, OpenAI Sora, Kling AI, and Luma Dream Machine for cinematic text-to-video, alongside Synthesia and HeyGen for presenter/avatar videos and Descript or Veed.io for transcript-based editing.',
    filterFn: (t) => t.category === 'Video Generation',
    keywords: 'AI video generators, text to video AI, best AI video tools, Runway alternatives',
    faq: [
      { q: 'Which AI tools can generate videos from text?', a: 'Runway Gen-3, Sora, Kling AI, Luma Dream Machine, Hailuo AI, Pika, and open-source Wan 2.1 generate video clips directly from text or image prompts.' },
      { q: 'Are there free AI video generators?', a: 'Yes. Platforms like Kling AI, Luma Dream Machine, Hailuo AI, Runway, and CapCut AI offer free credits or free starter plans.' },
    ],
  },
  coding: {
    slug: 'coding',
    title: 'AI Coding Assistants & Developer Tools',
    metaTitle: 'Best AI Coding Assistants & Developer Tools | Rayix AI',
    metaDescription: 'Explore AI code editors, pair programmers, app builders, and APIs including Cursor, GitHub Copilot, Claude Code, Bolt.new, v0, and Windsurf.',
    h1: 'AI Coding Assistants & Developer Tools',
    intro: 'Compare AI-first IDEs, autonomous coding agents, UI generators, and developer APIs tracked in the Rayix AI catalog.',
    directAnswer: 'Developers rely on Cursor and Windsurf for AI-native multi-file editing, GitHub Copilot for IDE autocomplete, Claude Code for terminal-based agentic workflows, and Bolt.new or v0 for rapid web UI and full-stack prototyping.',
    filterFn: (t) => t.category === 'Coding' || t.category === 'Developer Tools',
    keywords: 'AI coding assistants, AI tools for developers, GitHub Copilot alternatives, AI code editor',
    faq: [
      { q: 'How can developers use AI tools effectively?', a: 'Developers use AI tools for multi-file code generation, automated test writing, pull-request reviews, documentation, and rapid UI prototyping—always paired with human code review and test verification.' },
      { q: 'What are the best free AI coding tools?', a: 'Cursor, Codeium, Windsurf, Bolt.new, v0, and Ollama (for local open-weight code models) all offer free tiers or free local usage.' },
    ],
  },
  writing: {
    slug: 'writing',
    title: 'AI Writing Tools',
    metaTitle: 'Best AI Writing Tools & Copywriting Assistants | Rayix AI',
    metaDescription: 'Discover AI writing, editing, grammar, and content workflow tools including Grammarly, Notion AI, Jasper AI, Copy.ai, Writesonic, and QuillBot.',
    h1: 'Best AI Writing Tools',
    intro: 'Compare AI writing assistants for drafting, editing, academic clarity, marketing workflows, and tone refinement.',
    directAnswer: 'For general drafting and long-form clarity, Claude and ChatGPT lead among general assistants, while specialized tools like Grammarly (editing), Notion AI (workspace docs), QuillBot (paraphrasing), and Jasper or Copy.ai (marketing teams) target specific writing workflows.',
    filterFn: (t) => t.category === 'Writing',
    keywords: 'AI writing tools, best AI writer, AI copywriting software, free AI writing assistant',
    faq: [
      { q: 'Which AI writing tool is best for editing and grammar?', a: 'Grammarly and Hemingway App focus specifically on grammar, clarity, readability, and tone rather than generating generic filler.' },
    ],
  },
  productivity: {
    slug: 'productivity',
    title: 'AI Productivity Tools',
    metaTitle: 'Best AI Productivity Tools for Work & Focus | Rayix AI',
    metaDescription: 'Compare AI productivity tools for notes, email triage, scheduling, presentations, and personal knowledge management.',
    h1: 'Best AI Productivity Tools',
    intro: 'Streamline meetings, email triage, note synthesis, and slide creation with verified AI productivity software.',
    directAnswer: 'High-impact AI productivity tools include Notion AI for workspace Q&A, Gamma App for rapid presentations, NotebookLM for source-grounded study and briefing docs, and Shortwave or Superhuman for email triage.',
    filterFn: (t) => t.category === 'Productivity' || t.category === 'Presentations' || t.category === 'Automation',
    keywords: 'AI productivity tools, AI workflow tools, AI note taking, AI email assistant',
    faq: [
      { q: 'How do AI productivity tools save time?', a: 'They automate meeting transcription, email summarization, document Q&A, and first-draft slide creation so teams spend more time on review and decisions.' },
    ],
  },
  research: {
    slug: 'research',
    title: 'AI Research & Search Tools',
    metaTitle: 'Best AI Research & Citation Search Tools | Rayix AI',
    metaDescription: 'Discover AI research assistants with real-time citations and academic literature synthesis including Perplexity AI, Consensus, SciSpace, and NotebookLM.',
    h1: 'AI Research & Search Tools',
    intro: 'Compare citation-backed AI search engines and scientific paper assistants built for accurate, verifiable research.',
    directAnswer: 'Perplexity AI leads for real-time web research with inline citations, NotebookLM excels at querying your own uploaded PDFs and notes, and Consensus and SciSpace specialize in peer-reviewed scientific literature.',
    filterFn: (t) => t.category === 'Research AI' || t.category === 'Search AI',
    keywords: 'AI research tools, AI search engines, Perplexity alternatives, academic AI tools',
    faq: [
      { q: 'Which AI research tools provide real citations?', a: 'Perplexity AI, Consensus, SciSpace, and NotebookLM link answers directly to source web pages, uploaded files, or peer-reviewed papers.' },
    ],
  },
  design: {
    slug: 'design',
    title: 'AI Design Tools',
    metaTitle: 'Best AI Design Tools for UI, Branding & Visuals | Rayix AI',
    metaDescription: 'Explore AI design tools for UI/UX, diagrams, branding, and visual assets including Canva AI, Napkin AI, Figma plugins, and Framer.',
    h1: 'Best AI Design Tools',
    intro: 'Browse AI design assistants that turn rough wireframes, prompts, and text briefs into diagrams, UI layouts, and brand assets.',
    directAnswer: 'Designers use Canva AI for quick marketing templates, Napkin AI to turn text into structured diagrams, and AI-enabled web/UI tools like v0 and Framer to move from concept to interactive layouts.',
    filterFn: (t) => t.category === 'Design' || t.category === '3D & Animation',
    keywords: 'AI design tools, AI UI design, AI graphic design tools, Canva AI alternatives',
    faq: [
      { q: 'Can AI design tools replace UI/UX designers?', a: 'No—AI design tools accelerate layout exploration, diagramming, and asset variations, while human designers handle user research, accessibility, and system coherence.' },
    ],
  },
  education: {
    slug: 'education',
    title: 'AI Tools for Education & Students',
    metaTitle: 'Best AI Tools for Students & Education | Rayix AI',
    metaDescription: 'Find verified free and student-friendly AI tools for studying, flashcards, math explanations, research citations, and academic writing.',
    h1: 'AI Tools for Education & Students',
    intro: 'Discover practical AI study companions, math solvers, citation assistants, and note synthesizers for high school and university learners.',
    directAnswer: 'The best AI tools for students include NotebookLM for turning lecture notes and textbooks into study guides, Wolfram Alpha for step-by-step STEM math, Perplexity AI for cited web research, and Quizlet AI for active-recall flashcards.',
    filterFn: (t) => t.category === 'Education' || (t.tags || []).includes('students'),
    keywords: 'AI tools for students, AI education tools, free AI study tools, AI homework helper',
    faq: [
      { q: 'What is the best free AI tool for students?', a: 'Google NotebookLM is one of the strongest free student tools because it answers questions strictly from the PDFs, slides, and notes you upload, reducing hallucinations.' },
    ],
  },
  audio: {
    slug: 'audio',
    title: 'AI Voice, Audio & Music Generators',
    metaTitle: 'Best AI Voice, Audio & Music Generators | Rayix AI',
    metaDescription: 'Explore verified AI voice synthesis, dubbing, transcription, noise removal, and AI music tools including ElevenLabs, Suno, Udio, and Whisper.',
    h1: 'AI Voice, Audio & Music Generators',
    intro: 'Compare realistic speech synthesis, voice cloning, transcription, podcast cleanup, and generative AI music platforms.',
    directAnswer: 'ElevenLabs leads expressive text-to-speech and multilingual dubbing, OpenAI Whisper leads open-weight speech-to-text transcription, Suno and Udio lead generative music, and Adobe Podcast / Krisp handle voice cleanup.',
    filterFn: (t) => t.category === 'Audio' || t.category === 'Voice AI',
    keywords: 'AI voice generators, AI audio tools, AI music generators, ElevenLabs alternatives',
    faq: [
      { q: 'Which AI audio tools offer free tiers?', a: 'ElevenLabs, Suno, Udio, Adobe Podcast Enhance, and Krisp provide free starter tiers, while OpenAI Whisper is free to run locally.' },
    ],
  },
};

export const MODEL_CATEGORY_PAGES = {
  'open-source': {
    slug: 'open-source',
    title: 'Open Source & Open-Weight AI Models',
    metaTitle: 'Best Open Source AI Models (LLMs, Image & Video) | Rayix AI',
    metaDescription: 'Compare open-source and open-weight AI models including Llama, DeepSeek, Mistral, Qwen, FLUX, and Stable Diffusion with parameter counts and Hugging Face links.',
    h1: 'Open Source & Open-Weight AI Models',
    intro: 'Explore models with downloadable weights for self-hosting, fine-tuning, and private local deployment.',
    directAnswer: 'Leading open-weight AI models include DeepSeek R1 and V3 for reasoning and coding, Meta Llama 3 series for general-purpose LLMs, Qwen 2.5 for multilingual and code tasks, Mistral models for efficiency, and FLUX / Stable Diffusion for image generation.',
    filterFn: (m) => Boolean(m.open),
    keywords: 'open source AI models, open weight LLMs, self hosted AI models, Llama DeepSeek Mistral',
    faq: [
      { q: 'Which AI models are open source or open weight?', a: 'DeepSeek R1, Meta Llama 3, Mistral, Qwen 2.5, Google Gemma, Microsoft Phi-3, FLUX.1 Schnell, and Stable Diffusion provide downloadable weights.' },
    ],
  },
  llm: {
    slug: 'llm',
    title: 'Large Language Models (LLMs)',
    metaTitle: 'Best Large Language Models (LLMs) Compared | Rayix AI',
    metaDescription: 'Compare flagship LLMs and reasoning models including GPT-4o, o3, Claude 3.5 Sonnet, Gemini, Llama 3, and DeepSeek R1 by context window and capabilities.',
    h1: 'Large Language Models (LLMs)',
    intro: 'Compare proprietary and open-weight foundation language models by maker, context window, modalities, and core strengths.',
    directAnswer: 'Top Large Language Models span OpenAI GPT-4o and o3, Anthropic Claude series, Google Gemini models with 1M+ token context, and open-weight leaders like DeepSeek R1, Llama 3, and Qwen 2.5.',
    filterFn: (m) => ['LLM', 'Reasoning LLM', 'SLM', 'Code LLM'].includes(m.type),
    keywords: 'best AI models, large language models comparison, LLM benchmarks, context window',
    faq: [
      { q: 'How should I choose between proprietary and open-weight LLMs?', a: 'Choose frontier proprietary APIs for peak out-of-the-box multimodal or reasoning performance; choose open-weight models when data privacy, local execution, fine-tuning, or predictable hosting costs matter most.' },
    ],
  },
  'image-generation': {
    slug: 'image-generation',
    title: 'AI Image Generation Models',
    metaTitle: 'Best AI Image Generation & Diffusion Models | Rayix AI',
    metaDescription: 'Explore diffusion and image generation models including FLUX, Stable Diffusion, Midjourney, DALL-E 3, and ControlNet.',
    h1: 'AI Image Generation Models',
    intro: 'Compare foundation diffusion and transformer image models by openness, strengths, and ecosystem tooling.',
    directAnswer: 'Major image generation models include Midjourney (proprietary), FLUX from Black Forest Labs (open and Pro variants), Stable Diffusion XL / 3 (open ecosystem with ControlNet/LoRA), and DALL-E 3.',
    filterFn: (m) => ['Image Diffusion', 'Image Generation', 'Image Control'].includes(m.type),
    keywords: 'AI image models, diffusion models, FLUX vs Stable Diffusion, image generation architecture',
    faq: [
      { q: 'What is the difference between an image model and an image app?', a: 'An image model (like FLUX.1 or SDXL) is the underlying neural network, while apps like Krea AI, Getimg.ai, or DreamStudio wrap those models with user interfaces and workflows.' },
    ],
  },
  'video-generation': {
    slug: 'video-generation',
    title: 'AI Video Generation Models',
    metaTitle: 'Best AI Video Generation & Diffusion Models | Rayix AI',
    metaDescription: 'Explore AI video foundation models including Sora, Runway Gen-3, Kling, Wan, and Stable Video Diffusion.',
    h1: 'AI Video Generation Models',
    intro: 'Compare text-to-video and image-to-video foundation models powering modern generative video tools.',
    directAnswer: 'Key AI video foundation models include OpenAI Sora, Runway Gen-3, Kling, Luma Dream Machine, and open-weight models like Stable Video Diffusion and Wan.',
    filterFn: (m) => m.type === 'Video Diffusion',
    keywords: 'AI video models, video diffusion models, Sora, Runway Gen-3, open source video AI',
    faq: [
      { q: 'Can I run AI video models locally?', a: 'Yes, open-weight video models such as Stable Video Diffusion and Wan 2.1 can be run locally on high-VRAM GPUs.' },
    ],
  },
};

export const PROMPT_CATEGORY_PAGES = {
  image: {
    slug: 'image',
    title: 'AI Image Prompt Guide & Generator',
    metaTitle: 'AI Image Prompt Templates for Midjourney, FLUX & DALL-E | Rayix AI',
    metaDescription: 'Learn how to structure high-converting image prompts with subject, style, lighting, and negative prompts—plus ready-to-copy templates.',
    h1: 'AI Image Prompt Templates & Guide',
    intro: 'Structured formulas and copy-ready prompts for Midjourney, FLUX, Stable Diffusion, and DALL-E 3.',
    formula: '[Subject & Action] + [Medium / Art Style] + [Lighting & Atmosphere] + [Composition / Camera] + [Quality Constraints]',
    templates: [
      {
        title: 'Product Photography',
        prompt: 'Minimalist matte black wireless headphones resting on travertine stone, soft morning window light, shallow depth of field, 85mm studio lens, editorial product photography, crisp shadows',
      },
      {
        title: 'UI / Isometric Illustration',
        prompt: 'Clean isometric 3D illustration of a modern developer workspace with floating analytics charts, soft indigo and cyan ambient glow, matte clay material, clean dark background',
      },
      {
        title: 'Editorial Portrait',
        prompt: 'Candid editorial portrait of a robotics researcher in a modern lab, natural rim lighting, 50mm f/1.8 lens, realistic skin texture, warm color grading',
      },
    ],
  },
  video: {
    slug: 'video',
    title: 'AI Video Prompt Guide & Generator',
    metaTitle: 'AI Video Prompt Templates for Sora, Runway & Kling | Rayix AI',
    metaDescription: 'Master camera motion, pacing, lighting, and scene structure for Sora, Runway Gen-3, Kling AI, and Luma Dream Machine.',
    h1: 'AI Video Prompt Templates & Guide',
    intro: 'Write clear, physically grounded video prompts with explicit camera direction and subject motion.',
    formula: '[Scene & Subject] + [Subject Motion] + [Camera Movement] + [Visual Style & Lighting] + [Pacing / Duration]',
    templates: [
      {
        title: 'Aerial Establishing Shot',
        prompt: 'Slow drone aerial forward flight over mist-covered pine mountains at sunrise, golden volumetric rays breaking through clouds, 24fps cinematic film grain, steady smooth motion',
      },
      {
        title: 'Product Reveal Orbit',
        prompt: 'Slow 180-degree camera orbit around a brushed aluminum smartwatch on dark slate, subtle studio rim light moving across the glass face, crisp reflections, macro commercial style',
      },
    ],
  },
  coding: {
    slug: 'coding',
    title: 'AI Coding Prompt Guide & Templates',
    metaTitle: 'AI Coding Prompt Templates for Cursor, Claude & Copilot | Rayix AI',
    metaDescription: 'Write precise engineering prompts with stack constraints, edge cases, and test requirements for Cursor, Claude Code, and GitHub Copilot.',
    h1: 'AI Coding Prompt Templates & Guide',
    intro: 'Turn vague feature requests into deterministic, production-ready specifications for AI coding assistants.',
    formula: '[Goal & Behavior] + [Tech Stack & File Paths] + [Constraints & Security Rules] + [Tests / Verification]',
    templates: [
      {
        title: 'Next.js API Endpoint + Validation',
        prompt: 'Create a Next.js Pages Router API handler at pages/api/feedback.js that accepts POST JSON {email, message}, validates email format and message length (10-1000 chars), strips HTML tags, handles errors with clear status codes, and includes unit test cases.',
      },
      {
        title: 'Refactor for Accessibility & Performance',
        prompt: 'Audit this React component for keyboard navigation, semantic landmarks, unnecessary re-renders, and mobile viewport overflow at 375px. Preserve existing dark theme styles and explain each change.',
      },
    ],
  },
  writing: {
    slug: 'writing',
    title: 'AI Writing Prompt Guide & Templates',
    metaTitle: 'AI Writing Prompt Templates for ChatGPT, Claude & Jasper | Rayix AI',
    metaDescription: 'Generate clear, non-generic articles, emails, and documentation with structured role, audience, tone, and evidence constraints.',
    h1: 'AI Writing Prompt Templates & Guide',
    intro: 'Eliminate robotic AI filler by specifying reader intent, concrete examples, formatting, and strict constraints.',
    formula: '[Role] + [Deliverable & Topic] + [Target Reader] + [Evidence / Examples Required] + [What to Avoid]',
    templates: [
      {
        title: 'Technical How-To Guide',
        prompt: 'Act as a senior developer educator. Write a 900-word practical guide on setting up local LLM inference with Ollama. Include hardware RAM requirements in a comparison table, exact terminal commands, and common troubleshooting steps. Avoid hype adjectives.',
      },
      {
        title: 'Executive Product Brief',
        prompt: 'Summarize the attached customer interview notes into a 1-page brief with three sections: Top Pain Points (with verbatim quotes), Requested Workflows, and Recommended Q1 Priorities. Keep bullet points under 20 words.',
      },
    ],
  },
};

export { categories, aiModels };
