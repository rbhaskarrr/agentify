import type { Agent } from '../agents-data'

// Gumroad's overlay checkout opens on links marked data-gumroad-overlay-checkout.
// Until an agent has a Gumroad link, the button says it's coming to the store.
export default function BuyButton({ agent, className, label }: { agent: Agent; className: string; label?: string }) {
  if (!agent.gumroad) {
    return <span className={`${className} opacity-60 cursor-default`}>On the store soon</span>
  }
  return (
    <a href={agent.gumroad} data-gumroad-overlay-checkout="true" className={className}>
      {label || `Buy ${agent.name} — ${agent.price} →`}
    </a>
  )
}
