import Link from 'next/link';
import Image from 'next/image';
import DirectAnswer from './DirectAnswer';
import { HOW_TO_START } from '../../lib/geo';
import { buildHowToSchema, stringifyJsonLd } from '../../lib/seo';

const DEFAULT_STEPS = HOW_TO_START.map((step) => step.text);

export default function SeoLandingPage({
  badge,
  title,
  description,
  highlights,
  sections = [],
  faqs,
  relatedLinks,
  showKeyFacts = true,
  howToSteps = DEFAULT_STEPS,
  popularSearches,
  comparison,
}) {
  const howToJsonLd = buildHowToSchema({
    name: `How to start: ${title}`,
    description,
    steps: howToSteps,
  });

  return (
    <main className="flex-1 min-h-screen bg-[var(--page-bg)]">
      {howToJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(howToJsonLd) }} />
      ) : null}
      <section className="relative overflow-hidden border-b border-teal-900/10">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 70% 0%, rgba(15, 118, 110, 0.14), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(180, 83, 9, 0.08), transparent 50%)',
          }}
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-6">
          {badge && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-800/80">{badge}</p>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15]">
            {title}
          </h1>
          <p className="direct-answer text-lg text-slate-600 leading-relaxed max-w-2xl">{description}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              id="start"
              href="/"
              className="inline-block px-8 py-4 rounded-xl font-bold text-white bg-teal-800 hover:bg-teal-900 transition"
            >
              Start free video chat
            </Link>
            <Link
              href="/safety"
              className="inline-block px-8 py-4 rounded-xl font-semibold text-teal-900 bg-white/70 hover:bg-white border border-teal-900/10 transition"
            >
              Safety guidelines
            </Link>
          </div>
        </div>
      </section>

      {showKeyFacts && (
        <section className="py-12 px-4 sm:px-6 max-w-3xl mx-auto border-b border-teal-900/10">
          <DirectAnswer heading="Key facts" compact />
        </section>
      )}

      {highlights?.length > 0 && (
        <section className="py-14 px-4 sm:px-6 max-w-3xl mx-auto space-y-10">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Why people choose this chat</h2>
            <p className="text-sm text-slate-600">
              Free matching, no signup, peer-to-peer video when possible, skip anytime.
            </p>
          </div>
          <ul className="space-y-8">
            {highlights.map((item, i) => (
              <li key={item.title} className="grid gap-2 sm:grid-cols-[3rem_1fr] sm:gap-6">
                <span className="font-[family-name:var(--font-source-serif)] text-2xl text-teal-800/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {comparison && (
        <section className="py-12 px-4 sm:px-6 max-w-3xl mx-auto space-y-6 border-t border-teal-900/10">
          <h2 className="text-2xl font-bold text-slate-900">{comparison.title}</h2>
          {comparison.intro ? (
            <p className="text-sm text-slate-600 leading-relaxed">{comparison.intro}</p>
          ) : null}
          <div className="overflow-x-auto rounded-xl border border-teal-900/10 bg-white/70">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <caption className="sr-only">{comparison.title}</caption>
              <thead className="bg-teal-900/5 text-slate-900">
                <tr>
                  {comparison.headers.map((header) => (
                    <th key={header} scope="col" className="px-4 py-3 font-bold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row) => (
                  <tr key={row[0]} className="border-t border-teal-900/10">
                    {row.map((cell, i) => (
                      <td
                        key={`${row[0]}-${i}`}
                        className={`px-4 py-3 leading-relaxed ${i === 0 ? 'font-semibold text-slate-900' : 'text-slate-600'}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href="/" className="inline-block text-sm font-semibold text-teal-800 hover:underline">
            Start matching in the browser →
          </Link>
        </section>
      )}

      {howToSteps?.length > 0 && (
        <section className="py-12 px-4 sm:px-6 max-w-3xl mx-auto space-y-6 border-t border-teal-900/10">
          <h2 className="text-2xl font-bold text-slate-900">How to start in under a minute</h2>
          <ol className="space-y-4">
            {howToSteps.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                <span className="w-6 h-6 rounded-full bg-teal-800 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <Link
            href="/"
            className="inline-block text-sm font-semibold text-teal-800 hover:underline"
          >
            Open free video chat →
          </Link>
        </section>
      )}

      {sections.map((section) => (
        <section
          key={section.title}
          className="py-12 px-4 sm:px-6 max-w-3xl mx-auto space-y-4 border-t border-teal-900/10"
        >
          <h2 className="text-2xl font-bold text-slate-900">{section.title}</h2>
          {section.paragraphs?.map((p) => (
            <p key={p.slice(0, 48)} className="text-sm text-slate-600 leading-relaxed">
              {p}
            </p>
          ))}
          {section.steps?.length > 0 && (
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600">
              {section.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          )}
          {section.table && (
            <div className="overflow-x-auto rounded-xl border border-teal-900/10 bg-white/70">
              <table className="w-full min-w-[28rem] text-left text-sm">
                <caption className="sr-only">{section.title}</caption>
                <thead className="bg-teal-900/5 text-slate-900">
                  <tr>
                    {section.table.headers.map((header) => (
                      <th key={header} scope="col" className="px-4 py-3 font-bold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-teal-900/10">
                      {row.map((cell, index) => (
                        <td
                          key={`${row[0]}-${index}`}
                          className={`px-4 py-3 leading-relaxed ${index === 0 ? 'font-semibold text-slate-900' : 'text-slate-600'}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {section.bullets?.length > 0 && (
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
              {section.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {section.links?.length > 0 && (
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
              {section.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-teal-800 hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
          {section.image && (
            <Image
              src={section.image.src}
              alt={section.image.alt}
              width={section.image.width}
              height={section.image.height}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-auto w-full rounded-xl border border-teal-900/10"
            />
          )}
        </section>
      ))}

      {faqs?.length > 0 && (
        <section className="py-14 px-4 sm:px-6 border-y border-teal-900/10 bg-white/50">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-2xl font-bold text-slate-900">Frequently asked questions</h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q} className="space-y-2">
                  <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-14 px-4 sm:px-6 max-w-3xl mx-auto text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Ready to chat?</h2>
        <p className="text-sm text-slate-600">
          Free · no signup · adults 18+ · skip anytime
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-4 rounded-xl font-bold text-white bg-teal-800 hover:bg-teal-900 transition"
        >
          Start matching now
        </Link>
      </section>
    </main>
  );
}
