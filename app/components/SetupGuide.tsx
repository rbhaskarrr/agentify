import type { Agent } from '../agents-data'
import SiteNav from './SiteNav'

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-6">
      <div className="flex items-center gap-3 mb-4"><span className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">{n}</span><h2 className="text-xl font-bold">{title}</h2></div>
      <div className="text-slate-300 text-sm space-y-3 leading-relaxed">{children}</div>
    </div>
  )
}
const Code = ({ children }: { children: React.ReactNode }) => <code className="bg-slate-800 text-purple-300 px-1.5 py-0.5 rounded text-xs">{children}</code>

export default function SetupGuide({ agent }: { agent: Agent }) {
  let n = 0
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      <SiteNav />
      <div className="max-w-3xl mx-auto px-6 py-14">
        <h1 className="text-3xl font-extrabold mb-3">{agent.name}: setup guide</h1>
        <p className="text-slate-400 text-lg mb-10">About 15 minutes. No coding. The same steps are in the README inside your download.</p>

        <Step n={++n} title="Install Node.js and unzip">
          <p>Download the free LTS version of Node.js from <a className="text-purple-300 underline" href="https://nodejs.org">nodejs.org</a> and install it. Then unzip your download from Gumroad somewhere you&apos;ll find it again, such as Documents.</p>
        </Step>

        <Step n={++n} title="Try the demo">
          <p>Double-click <Code>demo-mac.command</Code> on a Mac or <Code>demo-windows.bat</Code> on Windows. The first run installs what it needs (about a minute), then the app opens in your browser with sample data. Nothing is posted anywhere.</p>
          <p className="text-slate-400">Mac says the file can&apos;t be opened? Right-click it, choose Open, then Open again.</p>
        </Step>

        {agent.insided && (
          <Step n={++n} title="Get your community API details">
            <ol className="list-decimal list-inside space-y-2">
              <li>Sign in to your Gainsight community as an admin and open <strong>Control</strong>.</li>
              <li>Go to <strong>Integrations &gt; API</strong> and create API credentials. Copy the <strong>Client ID</strong> and <strong>Client Secret</strong> (the secret is shown only once).</li>
              <li>In <strong>Control &gt; Users</strong>, open the account posts should appear under. The number in the page address is the <strong>Author ID</strong>.</li>
              <li>US communities use <Code>https://api2-us-west-2.insided.com</Code>; EU communities use <Code>https://api2-eu-west-1.insided.com</Code>.</li>
            </ol>
            <p className="text-slate-400">Menu names can differ slightly between community versions.</p>
          </Step>
        )}

        <Step n={++n} title="Fill in settings.txt">
          <p>Open <Code>settings.txt</Code> in the app folder with any text editor and fill in:</p>
          <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl">
            {agent.settings.map((s) => (
              <div key={s.name} className="p-3 grid md:grid-cols-[220px_1fr] gap-2"><Code>{s.name}</Code><span className="text-slate-400">{s.what}</span></div>
            ))}
          </div>
        </Step>

        <Step n={++n} title="Check your setup">
          <p>Open a terminal in the app folder (Mac: right-click the folder, New Terminal at Folder; Windows: type <Code>cmd</Code> in the folder&apos;s address bar) and run <Code>npm run check</Code>. It tests each setting, reads only, and tells you exactly what to fix.</p>
        </Step>

        <Step n={++n} title="Start the app">
          <p>Double-click <Code>start-mac.command</Code> or <Code>start-windows.bat</Code>. The app opens in your browser. Keep the black window open while you use it.</p>
          {agent.insided && <p>Posts are saved as drafts by default so you can review them in your community first.</p>}
        </Step>

        <p className="text-slate-500 text-sm">Stuck? Reply to your Gumroad receipt email and we&apos;ll help.</p>
      </div>
    </div>
  )
}
