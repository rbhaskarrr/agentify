// One place for every agent's details. The home page, product pages and setup
// guides all read from here. To make an agent buyable, put its Gumroad link in `gumroad`.

export type Setting = { name: string; what: string }
export type Agent = {
  slug: string
  icon: string
  name: string
  price: string
  gumroad: string // empty until the Gumroad product exists
  tagline: string
  cardFeatures: string[]
  intro: string
  details: { icon: string; title: string; desc: string }[]
  needs: string[]
  settings: Setting[]
  howItWorks: string[]
  faq: { q: string; a: string }[]
  insided: boolean // posts to the community, so it needs the inSided API steps
}

const CLAUDE_KEY: Setting = { name: 'ANTHROPIC_API_KEY', what: 'Your Claude API key from console.anthropic.com. Usage is billed to your own Anthropic account, usually a few cents per run.' }
const INSIDED: Setting[] = [
  { name: 'INSIDED_API_BASE', what: 'https://api2-us-west-2.insided.com for US communities, https://api2-eu-west-1.insided.com for EU' },
  { name: 'INSIDED_CLIENT_ID / INSIDED_CLIENT_SECRET', what: 'From Control > Integrations > API in your community' },
  { name: 'INSIDED_AUTHOR_ID', what: 'The numeric user ID that posts appear under (Control > Users, the number in the profile address)' },
  { name: 'PUBLISH_MODE', what: 'draft (saved for review in your community) or publish (live straight away)' },
]

export const AGENTS: Agent[] = [
  {
    slug: 'community-publisher',
    icon: '✦',
    name: 'Community Publisher',
    price: '$5',
    gumroad: 'https://agentifyy.gumroad.com/l/mikgcm',
    tagline: 'Write an article once and post it to your Gainsight community in up to 8 languages.',
    cardFeatures: ['English plus 7 languages, each as its own article', 'Preview every translation before posting', 'Save as drafts or publish live'],
    intro: 'Write your article once, tick the languages you want, preview every translation, and post them to your Gainsight community as drafts or live articles. It runs on your computer, so your keys stay with you.',
    details: [
      { icon: '🌍', title: '8 languages', desc: 'English, Spanish, French, German, Portuguese (Brazil), Japanese, Korean and Chinese (Simplified).' },
      { icon: '👀', title: 'Preview first', desc: 'See every translation side by side before anything is posted.' },
      { icon: '📝', title: 'Drafts or live', desc: 'Save drafts to review in your community, or publish straight away.' },
      { icon: '🔤', title: 'Keeps your formatting', desc: 'Headings, lists, links, code and product names come through intact.' },
      { icon: '🔒', title: 'Your keys stay with you', desc: 'Runs on your Mac or Windows computer. Nothing goes through Agentify.' },
      { icon: '✅', title: 'Setup checker', desc: 'One command tests your settings and tells you exactly what to fix.' },
    ],
    needs: ['Admin access to your Gainsight Customer Communities (inSided) site', 'A Claude (Anthropic) or DeepL API key for translation', 'Node.js (free) on a Mac or Windows computer'],
    settings: [...INSIDED, { name: 'TRANSLATION_PROVIDER', what: 'claude, deepl or none (English only)' }, CLAUDE_KEY, { name: 'DEEPL_API_KEY', what: 'Only if you use DeepL instead of Claude' }, { name: 'LANGUAGES', what: 'Which languages to offer, e.g. en,es,fr,de,pt,ja,ko,zh' }],
    howItWorks: ['Write your article in the app (plain text or Markdown)', 'Tick the languages and pick the community section', 'Preview the translations, then post as drafts or live'],
    faq: [
      { q: 'What does translation cost?', a: 'You use your own Claude or DeepL key. With Claude, an 800-word article in all 7 extra languages costs about $0.30. You can also post in English only.' },
      { q: 'Does it write articles for me?', a: 'No. You write the article; it translates and publishes it. To turn release notes or support tickets into articles, see our other agents.' },
    ],
    insided: true,
  },
  {
    slug: 'release-notes-publisher',
    icon: '📋',
    name: 'Release Notes Publisher',
    price: '$5',
    gumroad: '',
    tagline: 'Turns your release notes into a friendly announcement for your community.',
    cardFeatures: ['Reads GitHub releases, or paste any changelog', 'Rewrites for customers and drops internal items', 'Posts to your community as a draft or live'],
    intro: 'Pick a GitHub release or paste a changelog from anywhere. Claude rewrites it for your customers, grouping changes and leaving out internal items like refactors and dependency bumps. You edit, preview and post it to your community.',
    details: [
      { icon: '🐙', title: 'GitHub releases', desc: 'Lists your latest published releases, public or private repositories.' },
      { icon: '📋', title: 'Or paste anything', desc: 'Changelogs from Jira, Notion or a document work too: paste the text.' },
      { icon: '🧹', title: 'Customer-friendly', desc: "Groups changes into What's new, Improvements and Fixes, and skips internal-only items." },
      { icon: '🚫', title: 'No made-up features', desc: 'Writes only from your notes, and you review every word before it posts.' },
      { icon: '📝', title: 'Drafts or live', desc: 'Save as a draft in your community, or publish straight away.' },
      { icon: '🔒', title: 'Runs on your computer', desc: 'Your keys stay in a settings file on your machine.' },
    ],
    needs: ['Admin access to your Gainsight Customer Communities (inSided) site', 'A Claude (Anthropic) API key', 'Node.js (free) on a Mac or Windows computer', 'Optional: a GitHub repository with releases'],
    settings: [{ name: 'PRODUCT_NAME', what: 'Your product name, used in the announcement' }, { name: 'GITHUB_REPO', what: 'owner/name of the repository with your releases. Leave blank to paste notes instead' }, { name: 'GITHUB_TOKEN', what: 'Only for a private repository: a fine-grained token with read access to Contents' }, ...INSIDED, CLAUDE_KEY],
    howItWorks: ['Pick a GitHub release or paste your changelog', 'Claude writes the announcement; you edit and preview it', 'Post it to your community as a draft or live'],
    faq: [
      { q: 'Does it post automatically on release day?', a: 'No. You open the app, pick the release and post it, so a person always reviews the announcement first.' },
      { q: 'Do I need GitHub?', a: 'No. Paste release notes from any tool.' },
    ],
    insided: true,
  },
  {
    slug: 'support-ticket-summariser',
    icon: '🎫',
    name: 'Support Ticket Summariser',
    price: '$5',
    gumroad: '',
    tagline: 'Turns resolved support tickets into help articles for your community.',
    cardFeatures: ['Reads solved Zendesk tickets, or a CSV from any help desk', 'Removes emails and phone numbers before writing', 'Posts the article as a draft for your review'],
    intro: 'Load tickets solved in Zendesk, or upload a CSV export from Salesforce, Freshdesk or any help desk. Tick up to five tickets about the same problem, and Claude writes a help article from the fix. You review it and post it to your community.',
    details: [
      { icon: '🎫', title: 'Zendesk or CSV', desc: 'Connect Zendesk with an API token, or upload a CSV export from any help desk.' },
      { icon: '🛡️', title: 'Privacy first', desc: 'Emails, phone numbers and passwords are removed before text goes to Claude. Zendesk internal notes are never used.' },
      { icon: '🧠', title: 'Problem, cause, fix', desc: 'Writes the issue the way customers see it, then numbered steps to fix it.' },
      { icon: '🚫', title: 'No invented steps', desc: 'Writes only from what the tickets say, and you review it before posting.' },
      { icon: '📝', title: 'Drafts or live', desc: 'Save as a draft in your community, or publish straight away.' },
      { icon: '🔒', title: 'Runs on your computer', desc: 'Ticket data stays on your machine apart from the text sent to Claude.' },
    ],
    needs: ['Admin access to your Gainsight Customer Communities (inSided) site', 'A Claude (Anthropic) API key', 'Node.js (free) on a Mac or Windows computer', 'Zendesk API access, or a CSV export of closed cases'],
    settings: [{ name: 'PRODUCT_NAME', what: 'Your product name' }, { name: 'ZENDESK_SUBDOMAIN', what: 'The part before .zendesk.com. Leave the Zendesk settings blank to use CSV files' }, { name: 'ZENDESK_EMAIL / ZENDESK_API_TOKEN', what: 'An agent or admin email, and a token from Admin Center > Apps and integrations > Zendesk API' }, ...INSIDED, CLAUDE_KEY],
    howItWorks: ['Load solved Zendesk tickets or upload a CSV', 'Tick up to five tickets about one issue; Claude writes the article', 'Review, edit and post it to your community'],
    faq: [
      { q: 'Does it work with Salesforce?', a: 'Yes, through a CSV export of closed cases with columns such as Subject, Description and Resolution.' },
      { q: 'Is customer data safe?', a: 'It runs on your computer, removes emails and phone numbers before anything goes to Claude, and leaves out internal notes. Read each article before posting, since names inside ticket text can slip through.' },
    ],
    insided: true,
  },
  {
    slug: 'analytics-reporter',
    icon: '📊',
    name: 'Analytics Reporter',
    price: '$5',
    gumroad: '',
    tagline: 'A plain-English weekly report on your community health numbers.',
    cardFeatures: ['Works from your analytics CSV exports', 'This week against last week for every number', 'Written summary with Claude, or the table alone'],
    intro: 'Export daily figures as CSV from your community analytics. The app compares this week with last week for every number, and with a Claude key writes a short plain-English summary of what changed. Download it as a web page to share with your team.',
    details: [
      { icon: '📈', title: 'Week over week', desc: 'Totals for counts, averages for rates, with the change for each.' },
      { icon: '✍️', title: 'Plain-English summary', desc: 'Leads with the two or three changes that matter, using only your numbers.' },
      { icon: '📁', title: 'Any CSV', desc: 'Community analytics exports, or any file with a date column and numbers.' },
      { icon: '🗓️', title: 'Every Monday', desc: 'A command makes the report without opening the app, so you can schedule it.' },
      { icon: '📤', title: 'Easy to share', desc: 'Download as a web page or Markdown, or copy it into an email.' },
      { icon: '🔒', title: 'Runs on your computer', desc: 'Only summary numbers go to Claude, and only if you add a key.' },
    ],
    needs: ['Analytics exports as CSV (a date column and number columns)', 'Node.js (free) on a Mac or Windows computer', 'Optional: a Claude (Anthropic) API key for the written summary'],
    settings: [{ name: 'COMMUNITY_NAME', what: 'Used in the report headline' }, { name: 'REPORT_DAYS', what: '7 compares this week with last week; 30 compares months' }, { name: 'ANTHROPIC_API_KEY', what: 'Optional. Adds the written summary; without it you get the numbers table' }],
    howItWorks: ['Export daily analytics as CSV', 'Drop the files into the app', 'Get the table and summary, then download or share it'],
    faq: [
      { q: 'Does it connect to my community directly?', a: 'No. It works from CSV exports, so it fits any analytics tool and needs no API access.' },
      { q: 'Can it run automatically?', a: 'Yes. A one-line command makes the report from your latest export, and you can schedule it with Task Scheduler or cron.' },
    ],
    insided: false,
  },
]

export const getAgent = (slug: string) => AGENTS.find((a) => a.slug === slug)
