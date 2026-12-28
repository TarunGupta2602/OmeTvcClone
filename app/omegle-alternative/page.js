import SeoLandingPage from '../components/SeoLandingPage';
import { buildFaqSchema, buildJsonLdGraph, buildWebPageSchema, buildBreadcrumbSchema, stringifyJsonLd } from '../../lib/seo';
import { SITE_URL, SITE_NAME } from '../../lib/constants';

const title = 'Adult Omegle Alternative (18+) — Free, No Signup | Parvah';
const description =
  'Looking for an Omegle alternative? Parvah is a free 18+ browser video chat: no signup, no app, 1-on-1 matching, report tools.';

export const metadata = {
  title: {
    absolute: title,
  },
  description,
  alternates: { canonical: `${SITE_URL}/omegle-alternative` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/omegle-alternative`,
    siteName: SITE_NAME,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Adult Omegle alternative — free random video chat 18+' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.jpg'],
  },
};

const faqs = [
  {
    q: 'What is the best free Omegle alternative in 2026?',
    a: 'There is no single best option. Parvah is one free browser-based choice for adults 18 and older with no signup and no app. Check the age rule, reporting, privacy, account requirements, honesty and device access before choosing any alternative.',
  },
  {
    q: 'Is Omegle coming back in 2026?',
    a: 'No. Omegle announced its shutdown in November 2023.',
  },
  {
    q: 'Do I need to sign up for this Omegle alternative?',
    a: 'No account or email is needed for basic matching on Parvah.',
  },
  {
    q: 'Does it work on mobile?',
    a: 'Yes. Parvah works in a modern mobile browser; no app is required.',
  },
  {
    q: 'What if someone is inappropriate?',
    a: 'Use Next match to leave. Report user is available during a matched chat for rule-breaking behavior.',
  },
  {
    q: 'Is flirty chat allowed between adults?',
    a: 'Only when both people are adults and clearly consent. Stop if someone is uncomfortable.',
  },
];

const url = `${SITE_URL}/omegle-alternative`;
const breadcrumbs = [
  { name: 'Home', url: SITE_URL },
  { name: title, url },
];

const jsonLd = buildJsonLdGraph([
  buildWebPageSchema({ title, description, url }),
  buildBreadcrumbSchema({ items: breadcrumbs }),
  buildFaqSchema(faqs),
]);

export default function OmegleAlternativePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(jsonLd) }} />
      <SeoLandingPage
        badge="Omegle Alternative · Adults 18+"
        title="Omegle Alternative for Adults (18+): Free, No Signup"
        description={description}
        showKeyFacts={false}
        highlights={[]}
        howToSteps={[]}
        sections={[
          {
            title: 'What happened to Omegle',
            paragraphs: [
              'Omegle announced its shutdown in November 2023. Since then people who liked its simple one-click stranger video chat have looked for alternatives that work in a browser or an app.',
            ],
          },
          {
            title: 'Six things to check before you choose an alternative',
            steps: [
              'Age rule: is there a clear 18+ rule and a confirmation step before the camera starts?',
              'Reporting: is there a Report button, and is it easy to find during a chat?',
              'Privacy: is video recorded or stored? Read the privacy page before you start.',
              'Account: do you have to sign up before you see anyone?',
              'Honesty: does the site promise women or "girls waiting"? A random queue cannot promise that.',
              'Device: does it need an app, or does it work in the browser?',
            ],
          },
          {
            title: 'How Parvah answers the checklist',
            table: {
              headers: ['Check', 'Parvah'],
              rows: [
                ['Age rule', '18+ only, confirm before matching.'],
                ['Reporting', 'Report user and Next match are available during a matched chat.'],
                ['Privacy', 'No recording or archiving of chats; peer-to-peer video when the network allows.'],
                ['Account', 'No account.'],
                ['Honesty', 'Random matching, no gender guarantee.'],
                ['Device', 'Browser only, no app.'],
              ],
            },
            image: {
              src: '/img/lobby-queue.webp',
              alt: 'Parvah queue screen while waiting for a match',
              width: 1226,
              height: 768,
            },
          },
          {
            title: 'Test any alternative in five minutes',
            paragraphs: [
              'Open it on Wi-Fi. Look for the age rule before allowing the camera, then check whether a Report button is available during a matched chat. Allow only camera and microphone. Press Next match five times to see how big the pool is. Leave any chat that asks you to move to another app.',
            ],
          },
          {
            title: 'Using Parvah from the USA, UK, Canada or India',
            paragraphs: [
              'It works in any modern browser. Laws about adult content and age checks differ by country and region, so check your local rules.',
            ],
          },
          {
            title: 'OmeTV alternative',
            paragraphs: [
              'OmeTV adult alternative: People who used OmeTV for adult chats usually want the same basics: no account and a quick way to switch matches. You are matched as soon as another adult is online. Matching is faster at busy times. Parvah is a browser-based 18+ video chat with no registration and no app. Use Next match to switch, Stop or End session to leave, and Report user during a matched chat if someone breaks the rules. The Messages panel supports text, and Mute/Unmute and Camera off/on controls are available during a matched chat. OmeTV and Parvah are separate services with different rules, so check each service\'s own terms, age checks and safety tools before you choose. Parvah does not guarantee who you will match with, because matching is random.',
            ],
            links: [{ href: '/blog/ometv-nsfw-alternative', label: 'OmeTV NSFW alternative guide' }],
          },
          {
            title: 'Chatroulette and Emerald Chat alternatives',
            paragraphs: [
              'Chatroulette and Emerald Chat are other random video chat services. The same six checks apply to them: age rule, reporting, privacy, account, honesty and device.',
            ],
          },
          {
            title: 'Last reviewed',
            paragraphs: ['27 December 2026'],
          },
        ]}
        faqs={faqs}
      />
    </>
  );
}
