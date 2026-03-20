/** Multi-layer AI system architecture — full skills, expandable in UI */

const VISIBLE_COUNT = 5

export const SKILL_LAYERS = [
  {
    id: 'llm',
    title: 'LLM Layer',
    description: 'Intelligence & reasoning',
    icon: 'ai',
    glowColor: 'purple', // purple
    skills: [
      'OpenAI (GPT-4, GPT-4o, GPT-3.5)',
      'LangChain',
      'LangGraph',
      'Prompt Engineering',
      'RAG',
      'Embeddings',
      'Fine-tuning',
      'Hugging Face',
      'Function Calling',
      'ReAct Agent',
      'Agentic AI Workflows',
      'Multi-Agent Systems',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Layer',
    description: 'APIs & infrastructure',
    icon: 'backend',
    glowColor: 'blue',
    skills: [
      'Python',
      'Pydantic',
      'asyncio',
      'OOP',
      'FastAPI',
      'REST APIs',
      'Uvicorn',
      'REST API Development',
    ],
  },
  {
    id: 'data',
    title: 'Data Layer',
    description: 'Storage & pipelines',
    icon: 'database',
    glowColor: 'cyan',
    skills: [
      'PostgreSQL',
      'Supabase',
      'pgvector',
      'Vector Search',
      'Embedding Storage',
    ],
  },
  {
    id: 'llmops',
    title: 'LLMOps Layer',
    description: 'Observability & debugging',
    icon: 'llmops',
    glowColor: 'pink',
    skills: [
      'LangSmith',
      'Chain Tracing',
      'Prompt Evaluation',
      'Output Monitoring',
      'LLM Pipeline Debugging',
    ],
  },
  {
    id: 'security',
    title: 'Security Layer',
    description: 'Auth & access control',
    icon: 'security',
    glowColor: 'red',
    skills: [
      'JWT Authentication',
      'Supabase Row Level Security (RLS)',
      'Rate Limiting',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Deployment',
    description: 'DevOps & delivery',
    icon: 'tools',
    glowColor: 'green',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'Swagger',
      'ReDoc',
      'AWS S3',
      'Docker',
      'Vercel',
      'Render',
    ],
  },
]

export const getVisibleSkills = (skills) => skills.slice(0, VISIBLE_COUNT)
export const getHiddenSkills = (skills) => skills.slice(VISIBLE_COUNT)
export const hasMoreSkills = (skills) => skills.length > VISIBLE_COUNT
