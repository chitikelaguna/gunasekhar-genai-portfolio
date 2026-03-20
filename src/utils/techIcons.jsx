import {
  SiPython,
  SiFastapi,
  SiOpenai,
  SiLangchain,
  SiPostgresql,
  SiSupabase,
  SiVercel,
  SiDocker,
  SiReact,
  SiNodedotjs,
} from 'react-icons/si'

const tagToIcon = {
  Python: SiPython,
  FastAPI: SiFastapi,
  OpenAI: SiOpenai,
  LangChain: SiLangchain,
  LangGraph: SiLangchain,
  pgvector: SiPostgresql,
  PostgreSQL: SiPostgresql,
  Supabase: SiSupabase,
  Vercel: SiVercel,
  Docker: SiDocker,
  React: SiReact,
  Node: SiNodedotjs,
  LangSmith: SiLangchain,
}

export function getTechIcon(tag) {
  return tagToIcon[tag] || null
}

export function TechIcon({ tag, className = 'w-4 h-4 text-primary' }) {
  const Icon = getTechIcon(tag)
  if (!Icon) return null
  return <Icon className={className} aria-hidden />
}
