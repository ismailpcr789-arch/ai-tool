export const categories = [
  {
    id: 'text-writing',
    name: 'Text & Writing',
    slug: 'text-writing',
    icon: '✍️',
    color: '#00D4FF',
    description: 'AI-powered writing assistants, content generators, grammar checkers, and text optimization tools that help you write better and faster.',
    gradient: 'linear-gradient(135deg, #00D4FF 0%, #0099CC 100%)',
  },
  {
    id: 'image-generation',
    name: 'Image Generation',
    slug: 'image-generation',
    icon: '🎨',
    color: '#7C3AED',
    description: 'Create stunning visuals, artwork, and designs with AI image generation and editing tools powered by cutting-edge models.',
    gradient: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
  },
  {
    id: 'video-audio',
    name: 'Video & Audio',
    slug: 'video-audio',
    icon: '🎬',
    color: '#F472B6',
    description: 'Transform your video and audio content with AI-powered editing, generation, transcription, and enhancement tools.',
    gradient: 'linear-gradient(135deg, #F472B6 0%, #DB2777 100%)',
  },
  {
    id: 'code-dev',
    name: 'Code & Dev',
    slug: 'code-dev',
    icon: '💻',
    color: '#10B981',
    description: 'Supercharge your development workflow with AI code assistants, debuggers, code review tools, and automated testing platforms.',
    gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
  },
  {
    id: 'productivity',
    name: 'Productivity',
    slug: 'productivity',
    icon: '⚡',
    color: '#F59E0B',
    description: 'Boost your efficiency with AI-powered task management, scheduling, note-taking, and workflow automation tools.',
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
  },
  {
    id: 'research-data',
    name: 'Research & Data',
    slug: 'research-data',
    icon: '🔬',
    color: '#6366F1',
    description: 'Accelerate research and data analysis with AI tools for data mining, visualization, academic research, and insights extraction.',
    gradient: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
  },
  {
    id: 'marketing-seo',
    name: 'Marketing & SEO',
    slug: 'marketing-seo',
    icon: '📈',
    color: '#EF4444',
    description: 'Grow your online presence with AI-driven marketing automation, SEO optimization, social media management, and analytics tools.',
    gradient: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
  },
  {
    id: 'chatbots-assistants',
    name: 'Chatbots & Assistants',
    slug: 'chatbots-assistants',
    icon: '🤖',
    color: '#14B8A6',
    description: 'Build and deploy intelligent chatbots, virtual assistants, and conversational AI experiences for customer support and beyond.',
    gradient: 'linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)',
  },
];

export function getCategoryBySlug(slug) {
  return categories.find((cat) => cat.slug === slug);
}

export function getCategoryById(id) {
  return categories.find((cat) => cat.id === id);
}
