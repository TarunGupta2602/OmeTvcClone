import Link from 'next/link';
const MONEY_PAGES = [
  { href: '/random-video-chat', label: 'Random video chat' },
  { href: '/adult-video-chat', label: 'Adult video chat' },
  { href: '/omegle-alternative', label: 'Omegle alternative' },
  { href: '/no-signup-video-chat', label: 'No signup video chat' },
  { href: '/flirty-video-chat', label: 'Flirty video chat' },
  { href: '/safety', label: 'Safety' },
];

/** Server-rendered links so crawlers always find key URLs from the homepage. */
export default function HomeCrawlLinks() {
  return (
    <section className="bg-slate-50/90 border-t border-slate-200 py-8 px-4 sm:px-6" aria-labelledby="home-pages-heading">
      <div className="max-w-4xl mx-auto">
        <h2 id="home-pages-heading" className="text-sm font-bold text-slate-900 mb-1">
          Explore video chat
        </h2>
        <p className="text-xs text-slate-500 mb-4">Explore key pages and safety guidance.</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm mb-8">
          {MONEY_PAGES.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className="text-teal-700 hover:text-teal-900 hover:underline font-medium">
                {page.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
          <Link href="/blog" className="text-slate-600 hover:text-teal-700">
            All blog articles →
          </Link>
        </div>
      </div>
    </section>
  );
}
