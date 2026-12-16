import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AGENTS, getAgent } from '../../agents-data'
import AgentDetail from '../../components/AgentDetail'

export function generateStaticParams() {
  return AGENTS.map((a) => ({ slug: a.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getAgent(params.slug)
  return a ? { title: `${a.name} — Agentify`, description: a.tagline } : {}
}

export default function Page({ params }: { params: { slug: string } }) {
  const agent = getAgent(params.slug)
  if (!agent) notFound()
  return <AgentDetail agent={agent} />
}
