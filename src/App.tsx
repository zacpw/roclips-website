import { useEffect, useRef, useState } from 'react'

type IconName = 'grid' | 'video' | 'wallet' | 'chart' | 'arrow' | 'search' | 'bell' | 'close' | 'check' | 'link' | 'help' | 'external' | 'chevron' | 'bolt'
function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, string> = {
    grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    video: 'M4 4h16v16H4z M10 8l6 4-6 4z',
    wallet: 'M20 7H4V4h14v3 M3 7h18v14H3z M16 12h5v5h-5z',
    chart: 'M4 20V10 M10 20V4 M16 20v-8 M22 20H2',
    arrow: 'M5 12h14 M13 6l6 6-6 6',
    search: 'M21 21l-6-6 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
    bell: 'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5z M10 21h4',
    close: 'M6 6l12 12 M18 6 6 18',
    check: 'm5 12 4 4 10-10',
    link: 'm10 14 4-4 M9 16l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0 M15 8l2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0',
    help: 'M9 8a3 3 0 1 1 5 3c-2 1-2 2-2 3 M12 17h.01 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
    external: 'M14 3h7v7 M21 3 10 14 M10 3H3v18h18v-7',
    chevron: 'm9 5 7 7-7 7',
    bolt: 'm13 2-9 12h7l-1 8 10-13h-7z',
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`h-5 w-5 shrink-0 ${className}`} aria-hidden="true"><path d={paths[name]} /></svg>
}

const campaigns = [
  { id: 1, title: 'Steal the spotlight.', game: 'Steal a Brainrot', category: 'Trending', rate: 2.5, budget: 10000, remaining: 6840, days: 12, label: 'HOT CAMPAIGN', hue: 0, emoji: '◈', description: 'Wild steals. Unexpected wins. Turn your funniest Steal a Brainrot moments into clips everyone wants to share.' },
  { id: 2, title: 'Grow your views.', game: 'Grow a Garden', category: 'Gaming', rate: 2, budget: 8000, remaining: 5240, days: 18, label: 'COMMUNITY FAVORITE', hue: 95, emoji: '✿', description: 'From your first seed to a legendary harvest. Share surprising finds and satisfying garden transformations.' },
  { id: 3, title: 'Make every escape count.', game: '99 Nights in the Forest', category: 'Trending', rate: 3, budget: 12000, remaining: 9120, days: 8, label: 'HIGH PAYOUT', hue: 235, emoji: '♜', description: 'Capture close calls, team saves, and unforgettable survival moments from your nights in the forest.' },
  { id: 4, title: 'Your next big adventure.', game: 'Brookhaven RP', category: 'Roleplay', rate: 1.5, budget: 6000, remaining: 4200, days: 21, label: 'JUST ADDED', hue: 310, emoji: '◇', description: 'Tell a story worth watching. Bring your most creative roleplay moments to a whole new audience.' },
]
type Campaign = typeof campaigns[number]
type Submission = { id: number; campaign: string; url: string; handle: string; date: string }
const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffbf28]'

function BrandImage({ wordmark = false, className = '' }: { wordmark?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <svg role="img" aria-label="RoClips" viewBox="0 0 200 70" className={className}><rect width="200" height="70" rx="8" fill="#171717" /><text x="12" y="47" fontSize="38" fontWeight="900" fill="#ffb800">RoClips</text></svg>
    : <img src={wordmark ? '/images/roclips-wordmark.png' : '/images/roclips-logo.png'} alt={wordmark ? 'RoClips' : 'RoClips clapperboard logo'} onError={() => setFailed(true)} className={className} />
}

function Art({ className = '', hue = 0 }: { className?: string; hue?: number }) {
  const [failed, setFailed] = useState(false)
  return failed ? <svg viewBox="0 0 600 300" className={`h-full w-full ${className}`} role="img" aria-label="Stylized gaming world"><rect width="600" height="300" fill="#382651" /><path d="m200 200 100-150 100 150z" fill="#ffb800" /><rect x="260" y="130" width="80" height="80" fill="#181819" /></svg> : <img src="/images/roclips-world.png" alt="Blocky game characters exploring a neon-lit world" onError={() => setFailed(true)} className={`h-full w-full object-cover ${className}`} style={{ filter: `hue-rotate(${hue}deg)` }} />
}

function SubmitDialog({ campaign, close, save }: { campaign: Campaign; close: () => void; save: (s: Submission) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [views, setViews] = useState(10000)
  const [error, setError] = useState('')
  useEffect(() => {
    const previous = document.activeElement as HTMLElement
    ref.current?.querySelector<HTMLElement>('button')?.focus()
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'Tab') {
        const items = ref.current?.querySelectorAll<HTMLElement>('button, input, a[href]')
        if (!items?.length) return
        const first = items[0], last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', handler)
    return () => { document.removeEventListener('keydown', handler); previous?.focus() }
  }, [close])
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onMouseDown={e => { if (e.target === e.currentTarget) close() }}>
    <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="submit-title" className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-[#181819] p-7 shadow-2xl">
      <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-widest text-[#ffbf28]">LET’S MAKE IT COUNT</span><button aria-label="Close submission" onClick={close} className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg hover:bg-white/10 ${focus}`}><Icon name="close" /></button></div>
      <h2 id="submit-title" className="mt-2 text-3xl font-bold">Submit your clip.</h2><p className="mt-2 text-sm text-slate-300">{campaign.game} · {money(campaign.rate)} per 1,000 qualified views</p>
      <div className="my-5 rounded-xl bg-white/5 p-4 text-sm leading-6 text-slate-300">{campaign.description}<br /><span className="text-white">Requirements:</span> Original content, 15+ seconds, public TikTok, YouTube Shorts, or Instagram Reel. Include #RoClips and the game name.</div>
      <form onSubmit={e => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        const url = String(data.get('url'))
        try { const host = new URL(url).hostname.replace(/^www\./, ''); if (!['tiktok.com', 'youtube.com', 'youtu.be', 'instagram.com'].some(h => host === h || host.endsWith(`.${h}`))) throw new Error() } catch { setError('Please use a public TikTok, YouTube, or Instagram link.'); return }
        save({ id: Date.now(), campaign: campaign.game, url, handle: String(data.get('handle')), date: new Date().toISOString() })
      }} className="space-y-4">
        <label className="block text-sm font-medium">Creator handle<input name="handle" required placeholder="@yourusername" className={`mt-2 min-h-12 w-full rounded-lg border border-white/15 bg-[#101115] px-4 text-white ${focus}`} /></label>
        <label className="block text-sm font-medium">Public clip link<input name="url" type="url" required placeholder="https://www.tiktok.com/..." className={`mt-2 min-h-12 w-full rounded-lg border border-white/15 bg-[#101115] px-4 text-white ${focus}`} /></label>
        <label className="block text-sm font-medium">Estimate your payout <span className="float-right text-[#ffbf28]">{views.toLocaleString()} views → ${(views / 1000 * campaign.rate).toFixed(2)}</span><input aria-label="Estimated views" type="range" min="1000" max="100000" step="1000" value={views} onChange={e => setViews(Number(e.target.value))} className={`mt-4 min-h-6 w-full accent-[#ffbf28] ${focus}`} /></label>
        <label className="flex items-start gap-3 text-sm text-slate-300"><input type="checkbox" required className="mt-1 h-5 w-5 accent-[#ffbf28]" />I own this content and meet the campaign requirements.</label>
        {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
        <button className={`min-h-12 w-full rounded-lg bg-[#ffbf28] font-bold text-[#211708] hover:bg-[#ffd16a] ${focus}`}>Submit clip <span aria-hidden="true">↗</span></button>
        <p className="text-sm leading-6 text-slate-300">Preview only: saved on this device. No review or payment is initiated. Estimates depend on verified views and campaign approval.</p>
      </form>
    </div>
  </div>
}

function CampaignCard({ campaign: c, onOpen }: { campaign: Campaign; onOpen: () => void }) {
  const used = (c.budget - c.remaining) / c.budget * 100
  return <article className="group min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#181819] transition motion-safe:hover:-translate-y-1 hover:border-[#ffbf28]/40">
    <div className="relative h-44 overflow-hidden">
      <Art hue={c.hue} className="transition duration-500 motion-safe:group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />
      <span className="absolute left-4 top-4 rounded bg-black/80 px-2.5 py-1.5 text-xs font-bold tracking-wide text-white">{c.id === 1 ? '↗ ' : ''}{c.label}<span className="mt-1 block font-normal tracking-normal text-slate-300">Campaign placeholder artwork</span></span>
      <span className="absolute bottom-4 left-4 max-w-[80%] text-2xl font-black tracking-tight text-white">{c.game}</span>
      <span className="absolute bottom-4 right-4 text-3xl text-[#ffbf28]" aria-hidden="true">{c.emoji}</span>
    </div>
    <div className="p-5">
      <div className="flex items-center gap-2 text-xs text-slate-300"><span className="h-1.5 w-1.5 rounded-full bg-[#ffbf28]" />Active campaign<span className="ml-auto">{c.days} days left</span></div>
      <h3 className="mt-3 text-lg font-semibold">{c.title}</h3>
      <div className="my-5 flex items-end justify-between"><div><span className="text-3xl font-bold tracking-tight">${c.rate.toFixed(2)}</span><span className="ml-1 text-sm text-slate-300">/ 1K views</span></div><span className="rounded-md border border-white/10 px-2 py-1 text-xs text-slate-300">USD</span></div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#ffb800]" style={{ width: `${100 - used}%` }} /></div>
      <div className="mt-2 flex justify-between text-xs"><span className="text-slate-300"><span className="font-semibold text-white">{money(c.remaining)}</span> remaining</span><span className="text-slate-300">{money(c.budget)} budget</span></div>
      <button onClick={onOpen} className={`mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] text-sm font-semibold transition hover:border-[#ffbf28] hover:bg-[#ffbf28] hover:text-[#211708] ${focus}`}>View campaign<Icon name="arrow" className="h-4 w-4" /></button>
    </div>
  </article>
}

export default function App() {
  const [page, setPage] = useState('Campaigns')
  const [filter, setFilter] = useState('All campaigns')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('Featured')
  const [selected, setSelected] = useState<Campaign | null>(null)
  const [notice, setNotice] = useState('')
  const [help, setHelp] = useState(false)
  const [submissions, setSubmissions] = useState<Submission[]>(() => { try { return JSON.parse(localStorage.getItem('roclips-submissions') || '[]') } catch { return [] } })
  const close = useRef(() => setSelected(null)).current
  const visible = campaigns.filter(c => (filter === 'All campaigns' || c.category === filter) && `${c.game} ${c.title}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => sort === 'Highest payout' ? b.rate - a.rate : sort === 'Ending soon' ? a.days - b.days : a.id - b.id)
  const nav: { name: string; icon: IconName }[] = [{ name: 'Campaigns', icon: 'grid' }, { name: 'My submissions', icon: 'video' }, { name: 'Earnings', icon: 'wallet' }, { name: 'How it works', icon: 'help' }]
  function save(s: Submission) {
    const next = [s, ...submissions]
    setSubmissions(next); setSelected(null); setPage('My submissions')
    try { localStorage.setItem('roclips-submissions', JSON.stringify(next)); setNotice('Clip saved! Your submission is stored on this device.') } catch { setNotice('Clip added for this session. Device storage is unavailable.') }
  }
  return <div className="min-h-screen overflow-x-hidden bg-[#0d0d0e] font-sans text-[#f6f6f8] selection:bg-[#ffbf28] selection:text-black">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[224px] flex-col border-r border-white/[0.08] bg-[#111112] px-4 py-8 lg:flex">
      <a href="#" aria-label="RoClips home" onClick={e => { e.preventDefault(); setPage('Campaigns') }} className={`mb-12 flex min-h-11 items-center gap-2 px-2 ${focus}`}><BrandImage className="h-12 w-12 shrink-0 object-contain" /><BrandImage wordmark className="h-auto w-[128px] object-contain" /></a>
      <p className="mb-4 px-4 text-xs font-semibold tracking-[1.8px] text-slate-300">CREATOR WORKSPACE</p>
      <nav className="space-y-2">{nav.map(n => <button key={n.name} onClick={() => setPage(n.name)} aria-current={page === n.name ? 'page' : undefined} className={`flex min-h-12 w-full items-center gap-3 rounded-lg px-4 text-sm font-medium ${focus} ${page === n.name ? 'bg-[#ff3030]/10 text-[#ffd1c7]' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}><Icon name={n.icon} />{n.name}{n.name === 'Campaigns' && <span className="ml-auto rounded bg-[#ff3030]/20 px-1.5 py-0.5 text-xs">{campaigns.length}</span>}</button>)}</nav>
      <div className="mt-auto rounded-xl border border-white/10 bg-gradient-to-br from-[#2b211b] to-[#191b1c] p-4"><span className="text-xl text-[#ffbf28]">✳</span><h3 className="mt-3 text-sm font-semibold">Good clips. Real rewards.</h3><p className="mt-2 text-sm leading-6 text-slate-300">Your next viral moment could be your next payday.</p><button onClick={() => setPage('How it works')} className={`mt-3 flex min-h-11 items-center gap-2 text-sm font-medium text-[#ffbf28] ${focus}`}>How it works <Icon name="arrow" className="h-4 w-4" /></button></div>
      <button onClick={() => setHelp(!help)} className={`mt-5 flex min-h-11 items-center gap-3 px-4 text-sm text-slate-300 ${focus}`}><Icon name="help" />Help & support<Icon name="external" className="ml-auto h-4 w-4" /></button>
      <div className="mt-4 border-t border-white/10 px-4 pt-5 text-xs text-slate-300">© {new Date().getFullYear()} RoClips</div>
    </aside>
    <div className="lg:ml-[224px]">
      <header className="flex min-h-[82px] items-center justify-between gap-4 border-b border-white/[0.08] px-5 md:px-9">
        <div className="flex items-center text-sm text-slate-300"><button aria-label="RoClips home" onClick={() => setPage('Campaigns')} className={`mr-3 min-h-11 lg:hidden ${focus}`}><BrandImage wordmark className="h-auto w-24" /></button><span className="hidden sm:inline">Creator studio <span className="mx-3 text-slate-300">/</span></span><span className="hidden text-white sm:inline">{page}</span></div>
        <div className="flex items-center gap-4"><span className="hidden rounded-md border border-[#ffbf28]/20 bg-[#ffbf28]/5 px-3 py-1.5 text-xs font-medium text-[#ffbf28] sm:block">✦ Creator preview</span><button aria-label="Notifications" onClick={() => setNotice('You’re all caught up. New campaign updates will appear here.')} className={`relative flex min-h-11 min-w-11 items-center justify-center rounded-full hover:bg-white/5 ${focus}`}><Icon name="bell" /><span className="absolute right-3 top-2.5 h-1.5 w-1.5 rounded-full bg-[#ffbf28]" /></button><div className="h-7 w-px bg-white/10" /><span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ffbf28]/40 bg-[#342518] text-sm font-bold text-[#ffd276]">RC</span></div>
      </header>
      <nav className="flex gap-1 overflow-x-auto border-b border-white/10 px-4 lg:hidden">{nav.map(n => <button key={n.name} onClick={() => setPage(n.name)} className={`min-h-12 whitespace-nowrap rounded px-3 text-sm ${focus} ${page === n.name ? 'text-[#ffbf28]' : 'text-slate-300'}`}>{n.name}</button>)}</nav>
      <main className="mx-auto max-w-[1550px] px-5 py-8 md:px-9">
        {notice && <div role="status" className="mb-5 flex items-center justify-between gap-4 rounded-lg border border-[#ffbf28]/25 bg-[#30251a] px-4 py-2 text-sm text-[#ffe0a0]">{notice}<button aria-label="Dismiss notification" onClick={() => setNotice('')} className={`flex min-h-11 min-w-11 items-center justify-center ${focus}`}><Icon name="close" /></button></div>}
        {help && <div className="mb-5 rounded-xl border border-white/10 bg-[#1c1e23] p-5"><h2 className="font-semibold">Need a hand?</h2><p className="mt-2 text-sm leading-6 text-slate-300">Choose a campaign to read its requirements, then submit a public clip link. This is a local preview: submissions are not sent to a review team and no payments are processed.</p></div>}
        {page === 'Campaigns' && <>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3"><div><div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[2.4px] text-[#ffbf28]"><span className="h-1.5 w-1.5 rounded-full bg-[#ff3030]" />THE CREATOR OPPORTUNITY</div><h1 className="text-3xl font-semibold tracking-[-1.3px] md:text-[36px]">Great moments deserve more.</h1><p className="mt-3 text-sm text-slate-300">Discover your next campaign. Make something worth watching.</p></div><span className="text-xs tracking-widest text-slate-300">ROBLOX CREATORS, THIS IS YOURS.</span></div>
          <section className="relative isolate overflow-hidden rounded-2xl border border-white/10 bg-[#171515]">
            <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-48 -z-10 h-[600px] w-[600px] rounded-full bg-[radial-gradient(ellipse,rgba(255,35,20,0.13),transparent_68%)]" />
            <div className="grid items-center md:grid-cols-[1.1fr_0.9fr]">
              <div className="p-7 md:p-10 xl:p-12">
                <span className="flex items-center gap-2 text-xs font-semibold tracking-[2px] text-slate-300"><span className="h-px w-6 bg-[#ffb800]" />YOUR GAMEPLAY. YOUR OPPORTUNITY.</span>
                <h2 className="mt-6 text-5xl font-semibold leading-[1.04] tracking-[-2.5px] xl:text-[64px]">Play it.<br />Clip it. <span className="text-[#ffbf28]">Earn it.</span></h2>
                <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">You’re already making the moments.<br />Turn your best Roblox clips into your next payday.</p>
                <button onClick={() => document.getElementById('campaign-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className={`mt-7 inline-flex min-h-12 items-center gap-7 rounded-lg bg-[#ffb800] px-6 text-sm font-bold text-[#17120b] transition hover:bg-[#ffd16a] ${focus}`}>Find your campaign <Icon name="arrow" className="h-4 w-4" /></button>
              </div>
              <div className="relative flex min-h-[260px] flex-col items-center justify-center px-8 pb-10 md:min-h-[350px] md:py-10">
                <div aria-hidden="true" className="absolute inset-x-6 top-1/2 h-px rotate-[-25deg] bg-gradient-to-r from-transparent via-[#ffb800]/30 to-transparent" />
                <div aria-hidden="true" className="absolute h-60 w-60 rounded-full border border-white/[0.06] xl:h-72 xl:w-72" />
                <BrandImage className="relative h-44 w-44 object-contain drop-shadow-[0_20px_24px_rgba(0,0,0,0.4)] xl:h-52 xl:w-52" />
                <BrandImage wordmark className="relative mt-4 h-auto w-full max-w-[290px] object-contain" />
                <span className="relative mt-5 text-xs font-medium tracking-[3px] text-slate-300">MADE FOR THE MOMENT.</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-7 py-4 md:px-10"><span className="flex items-center gap-2 text-xs text-slate-300"><span className="h-1.5 w-1.5 rounded-full bg-[#ffb800]" />Create on your terms.</span><span className="text-xs font-medium tracking-wide text-slate-300">TIKTOK <span className="mx-3 text-[#ff4949]">/</span> SHORTS <span className="mx-3 text-[#ff4949]">/</span> REELS</span></div>
          </section>
          <div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[{ icon: 'grid', value: campaigns.length, label: 'Live campaigns' }, { icon: 'wallet', value: money(campaigns.reduce((a, c) => a + c.remaining, 0)), label: 'Available to earn' }, { icon: 'chart', value: `$${Math.max(...campaigns.map(c => c.rate)).toFixed(2)}`, label: 'Up to / 1K views' }, { icon: 'video', value: '3 platforms', label: 'TikTok, Shorts & Reels' }].map(s => <div key={s.label} className="flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.08] bg-[#161617] p-4"><span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-[#ffbf28] sm:flex"><Icon name={s.icon as IconName} /></span><div><p className="text-lg font-bold tracking-tight md:text-xl">{s.value}</p><p className="mt-1 text-xs text-slate-300">{s.label}</p></div></div>)}</div>
          <section id="campaign-list" className="scroll-mt-5"><div className="flex items-center gap-3"><h2 className="text-xl font-bold tracking-tight">Find your next campaign</h2><span className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-slate-300">{campaigns.length}</span></div>
            <div className="mb-5 mt-5 flex flex-col justify-between gap-4 xl:flex-row"><div role="tablist" aria-label="Campaign categories" className="flex flex-wrap gap-1 rounded-lg bg-[#1c1c1d] p-1">{['All campaigns', 'Trending', 'Gaming', 'Roleplay'].map(t => <button role="tab" aria-selected={filter === t} key={t} onClick={() => setFilter(t)} className={`min-h-11 rounded-md px-4 text-sm font-medium ${focus} ${filter === t ? 'bg-[#392a19] text-[#ffd276]' : 'text-slate-300 hover:text-white'}`}>{t === 'Trending' && <span className="mr-1.5" aria-hidden="true">↗</span>}{t}</button>)}</div><div className="flex min-w-0 gap-3"><label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 px-3 text-slate-300"><Icon name="search" className="h-4 w-4" /><input aria-label="Search campaigns" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search campaigns..." className={`min-h-11 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-300 ${focus}`} /></label><select aria-label="Sort campaigns" value={sort} onChange={e => setSort(e.target.value)} className={`min-h-11 max-w-[150px] rounded-lg border border-white/10 bg-[#191a1e] px-3 text-sm text-slate-300 ${focus}`}><option>Featured</option><option>Highest payout</option><option>Ending soon</option></select></div></div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{visible.map(c => <CampaignCard key={c.id} campaign={c} onOpen={() => setSelected(c)} />)}</div>{!visible.length && <div className="rounded-xl border border-white/10 p-12 text-center text-slate-300">No campaigns found. Try another search or category.</div>}
          </section>
        </>}
        {page === 'My submissions' && <section><h1 className="text-3xl font-bold tracking-tight">My submissions</h1><p className="mt-2 text-sm text-slate-300">Your clips, all in one place. Saved on this device only.</p>{submissions.length ? <div className="mt-7 space-y-4">{submissions.map(s => <article key={s.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#181819] p-5"><div><h2 className="font-semibold">{s.campaign}</h2><p className="mt-2 text-sm text-slate-300">{s.handle} · {new Date(s.date).toLocaleString()}</p><a href={s.url} target="_blank" rel="noreferrer" className={`mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-[#ffbf28] ${focus}`}>Open clip <Icon name="external" className="h-4 w-4" /></a></div><span className="rounded-full bg-[#ffbf28]/10 px-3 py-2 text-xs text-[#ffbf28]">Saved locally · Not submitted for review</span></article>)}</div> : <div className="mt-8 rounded-2xl border border-dashed border-white/15 p-12 text-center"><Icon name="video" className="mx-auto h-10 w-10 text-[#ffbf28]" /><h2 className="mt-5 text-xl font-semibold">Your first clip starts here.</h2><p className="mt-2 text-sm text-slate-300">Find a campaign you love and show us your best moment.</p><button onClick={() => setPage('Campaigns')} className={`mt-6 min-h-11 rounded-lg bg-[#ffbf28] px-5 text-sm font-bold text-black ${focus}`}>Explore campaigns</button></div>}</section>}
        {page === 'Earnings' && <section><h1 className="text-3xl font-bold">Your earnings</h1><p className="mt-2 text-sm text-slate-300">A clear picture of your clipping journey.</p><div className="mt-7 grid gap-5 md:grid-cols-3">{[['Available balance', '$0.00'], ['Paid out', '$0.00'], ['Clips saved locally', submissions.length]].map(([label, value]) => <div key={label} className="rounded-xl border border-white/10 bg-[#181819] p-6"><p className="text-sm text-slate-300">{label}</p><p className="mt-4 text-3xl font-bold">{value}</p></div>)}</div><div className="mt-6 rounded-xl border border-white/10 p-6"><h2 className="text-lg font-semibold">Real clips. Transparent terms.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">This preview does not track views, verify submissions, or process payouts. A connected review and payment service is required to enable real earnings. Explore campaign rates and use the submission calculator to estimate potential rewards.</p><button onClick={() => setPage('Campaigns')} className={`mt-4 flex min-h-11 items-center gap-2 text-sm text-[#ffbf28] ${focus}`}>Find a campaign<Icon name="arrow" /></button></div></section>}
        {page === 'How it works' && <section><span className="text-xs font-semibold tracking-widest text-[#ffbf28]">FROM GAMEPLAY TO PAYDAY</span><h1 className="mt-3 text-4xl font-bold tracking-tight">Play your way. Make it pay.</h1><div className="mt-8 grid gap-5 md:grid-cols-3">{[['01', 'Pick your campaign', 'Find a game you love, check its payout rate, and read the content requirements.'], ['02', 'Create & share', 'Make an original clip, post it publicly on TikTok, Shorts, or Reels, and copy the link.'], ['03', 'Submit your moment', 'Add your clip link and creator handle. In a live service, qualified views would be reviewed before payout.']].map(([num, title, desc]) => <div key={num} className="rounded-2xl border border-white/10 bg-[#181819] p-7"><span className="text-4xl font-black text-[#ffbf28]">{num}</span><h2 className="mt-6 text-xl font-bold">{title}</h2><p className="mt-3 text-sm leading-7 text-slate-300">{desc}</p></div>)}</div><button onClick={() => setPage('Campaigns')} className={`mt-7 flex min-h-12 items-center gap-4 rounded-lg bg-[#ffbf28] px-6 font-semibold text-black ${focus}`}>Find your first campaign<Icon name="arrow" /></button><p className="mt-5 text-sm text-slate-300">Local preview only. No real submissions, view verification, or payouts.</p></section>}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-300"><p>Built for creators. Powered by your best moments.</p><p>Independent platform. Not affiliated with Roblox.</p></footer>
      </main>
    </div>
    {selected && <SubmitDialog campaign={selected} close={close} save={save} />}
  </div>
}
