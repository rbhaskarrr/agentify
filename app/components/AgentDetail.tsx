import type { Agent } from '../agents-data'
import BuyButton from './BuyButton'
import SiteNav from './SiteNav'

const BTN = 'inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 text-white font-bold px-8 py-4 rounded-xl transition-opacity'

export default function AgentDetail({ agent }: { agent: Agent }) {
  return (
    <div className="min-h-screen font-sans text-slate-900">
      <SiteNav />
      <section className="bg-slate-900 pt-16 pb-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="text-5xl mb-4">{agent.icon}</div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">{agent.name}</h1>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed">{agent.intro}</p>
          <BuyButton agent={agent} className={BTN} />
          <p className="text-slate-500 text-sm mt-4">{agent.price} one-time · Instant download · 12 months of updates</p>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {agent.details.map((d) => (
            <div key={d.title} className="border border-slate-200 rounded-2xl p-6">
              <div className="text-2xl mb-3">{d.icon}</div>
              <h3 className="font-bold mb-2">{d.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-extrabold mb-6">How it works</h2>
            <ol className="space-y-4">
              {agent.howItWorks.map((s, i) => (
                <li key={s} className="flex gap-4"><span className="w-8 h-8 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">{i + 1}</span><span className="text-slate-600 pt-1">{s}</span></li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold mb-6">What you need</h2>
            <ul className="space-y-3">
              {agent.needs.map((n) => <li key={n} className="text-slate-600 flex gap-2"><span className="text-purple-600">✓</span>{n}</li>)}
            </ul>
            <p className="text-slate-500 text-sm mt-6">It runs on your computer and opens in your browser. Setup takes about 15 minutes with the <a className="text-purple-700 underline" href={`/setup/${agent.slug}/`}>setup guide</a>.</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-extrabold mb-8 text-center">Questions</h2>
          <div className="space-y-4">
            {[...agent.faq, { q: 'Is it a one-time payment?', a: `Yes. ${agent.price} once, with 12 months of updates and no subscription.` }].map((f) => (
              <div key={f.q} className="border border-slate-200 rounded-xl p-5"><h3 className="font-semibold mb-2">{f.q}</h3><p className="text-slate-500 text-sm leading-relaxed">{f.a}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-20 px-6 text-center">
        <h2 className="text-3xl font-extrabold text-white mb-6">Get {agent.name}</h2>
        <BuyButton agent={agent} className={BTN} />
        <p className="text-slate-600 text-xs mt-10">Agentify is not affiliated with Gainsight. Gainsight and inSided are trademarks of Gainsight, Inc.</p>
      </section>
    </div>
  )
}
