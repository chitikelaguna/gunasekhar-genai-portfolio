/** Experience section — structured for timeline + accordion cards */
export const experience = [
  {
    id: 'kdigital',
    company: 'KDigital Technologies',
    role: 'GenAI Engineer',
    type: 'Full-time',
    period: 'Aug 2025 – Present',
    location: 'Hyderabad, India (On-site)',
    summary:
      'Building production-grade AI platforms for interviews, assessments, CRM automation, and intelligent assistants using LLMs, RAG pipelines, and agentic architectures.',
    contributions: [
      'Designed scalable FastAPI backend systems with clean architecture and modular workflows',
      'Built RAG pipelines using embeddings, vector search, and contextual retrieval',
      'Developed agentic AI workflows with reasoning, tool execution, and memory',
      'Implemented real-time AI evaluation engines with scoring and feedback',
      'Engineered secure multi-user systems using Supabase (PostgreSQL + pgvector + RLS)',
      'Solved serverless deployment challenges (cold starts, runtime limits)',
      'Optimized latency, token usage, and response accuracy',
    ],
    contributionIcons: [
      'backend',
      'ai',
      'ai',
      'performance',
      'database',
      'cloud',
      'performance',
    ],
    projects: [
      {
        id: 'edify',
        name: 'Edify SalesBot',
        description: 'CRM AI agent with natural language CRUD, LangGraph workflows, tool execution, and email automation.',
      },
      {
        id: 'mockmate',
        name: 'AI MockMate',
        description: 'AI interview platform (technical, coding, HR, behavioral) with real-time evaluation and voice pipelines.',
      },
      {
        id: 'skill-assessment',
        name: 'Skill Assessment Platform',
        description: 'Auto question generation from PDFs/videos, RAG + GPT evaluation system.',
      },
      {
        id: 'rag-chatbot',
        name: 'RAG Chatbot',
        description: 'Multi-PDF Q&A with embeddings, vector search, and contextual retrieval.',
      },
    ],
  },
]
