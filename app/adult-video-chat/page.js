import SeoLandingPage from '../components/SeoLandingPage';
import { buildFaqSchema, buildJsonLdGraph, buildWebPageSchema, buildBreadcrumbSchema, stringifyJsonLd } from '../../lib/seo';
import { SITE_URL, SITE_NAME } from '../../lib/constants';

const title = 'Adult Video Chat 18+ — Free, No Registration | Parvah';
const description =
  'Free 18+ video chat with random adults. No registration, no signup, no app. Confirm your age, match 1-on-1, skip anytime. Consent-first, with report tools.';

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/adult-video-chat` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/adult-video-chat`,
    siteName: SITE_NAME,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Free adult video chat with strangers' }],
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
    q: 'Do I need an account?',
    a: 'No account or email is needed.',
  },
  {
    q: 'Is it free?',
    a: 'Yes.',
  },
  {
    q: 'Can I choose to talk only to women or men?',
    a: 'No. Matching is random; press Next match to switch.',
  },
  {
    q: 'What if someone threatens me or asks for money?',
    a: 'Stop talking. Do not pay or send anything. Save messages or links, use Report user during a matched chat, and report it to your local cybercrime authority.',
  },
  {
    q: 'Are my chats recorded?',
    a: 'No. Parvah does not record or store video chats.',
  },
  {
    q: 'Is adult video chat legal where I live?',
    a: 'Laws about adult content differ by country and region. Parvah is for adults 18 and older, and you are responsible for following the laws where you live.',
  },
];

const url = `${SITE_URL}/adult-video-chat`;
const breadcrumbs = [
  { name: 'Home', url: SITE_URL },
  { name: title, url },
];

const jsonLd = buildJsonLdGraph([
  buildWebPageSchema({ title, description, url }),
  buildBreadcrumbSchema({ items: breadcrumbs }),
  buildFaqSchema(faqs),
]);

export default function AdultVideoChatPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(jsonLd) }} />
      <SeoLandingPage
        badge="Adult Video Chat · 18+"
        title="Free Adult Video Chat (18+), No Registration"
        description={description}
        highlights={[
          {
            title: 'Random adult matching',
            desc: 'The queue pairs adults randomly; who is online determines availability.',
          },
          {
            title: 'No signup wall',
            desc: 'Jump into adult random video chat without email, credits, or an account.',
          },
          {
            title: 'Privacy-minded WebRTC',
            desc: 'Video routes peer-to-peer when possible and is not archived on Parvah servers.',
          },
          {
            title: 'You must confirm you are 18 or older',
            desc: 'Age confirmation before chat. Under-18 users are prohibited.',
          },
          {
            title: 'Free & unlimited matching',
            desc: 'No time limits for basic matching — keep finding new people until the vibe clicks.',
          },
        ]}
        sections={[
          {
            title: 'How adult video chat works on Parvah',
            paragraphs: [
              'Parvah\'s adult video chat is a free, random 1-on-1 queue for adults who confirm they are 18 or older. There is no account to create and nothing to download. You are matched as soon as another adult is online. Matching is faster at busy times.',
              'This page explains how adult video chat on Parvah works, what is and is not allowed, and how to stay safe.',
              'During a matched chat, the Messages panel supports text. Mute/Unmute and Camera off/on are available, along with Next match, Stop, and End session. Report user is available only while matched.',
            ],
            links: [
              { href: '/', label: 'Start free video chat' },
              { href: '/safety', label: 'Safety guidelines' },
            ],
            image: {
              src: '/img/age-confirm.webp',
              alt: 'Parvah age confirmation screen',
              width: 831,
              height: 768,
            },
          },
          {
            title: 'Adult video chat with no registration',
            paragraphs: [
              'Parvah does not ask you to register. There is no account, email or password to create, and nothing to download. Open the site in your browser, confirm that you are 18 or older, and allow your camera and microphone. Matching is random, so you cannot choose who you meet. Use Next match to switch, Stop or End session to leave, and Report user during a matched chat if someone breaks the rules.',
            ],
          },
          {
            title: 'What kind of conversations happen here',
            paragraphs: [
              'Matching is random, so every chat is different. Many people just want to talk, make friends, or pass a late night with someone new. Some conversations are flirty. Anything more intimate than that must be mutual: both adults have to be comfortable, and either person can leave at any time.',
            ],
          },
          {
            title: 'Rules that apply to everyone',
            paragraphs: [
              'You must be 18 or older. Anyone under 18 is not allowed to use Parvah.',
              'Consent comes first. If someone is uncomfortable, stop and press Next match.',
              'No harassment, threats, hate speech, or pressure.',
              'No recording or sharing another person\'s video or screenshots without their permission.',
              'No illegal content of any kind.',
              'Report user is available during a matched chat for rule-breaking behavior.',
            ],
          },
          {
            title: 'A simple consent check',
            paragraphs: [
              'Consent is not a one-time question. Start neutral and friendly. Ask once, lightly: "Are you here to chat, flirt, or just see who is on?" Match their level, and if the answer is vague, keep it at a normal conversation. Hesitation, silence or looking away means slow down or press Next match. A no ends the topic, with no second ask.',
            ],
            image: {
              src: '/img/chat-controls.webp',
              alt: 'Parvah chat controls: Next match, Stop, report and block icons, mute and camera buttons',
              width: 1223,
              height: 768,
            },
          },
          {
            title: 'Scam and pressure patterns on adult chat',
            bullets: [
              'Someone asks you to move to another app straight away.',
              'Someone asks for money, gift cards, crypto or a "verification fee".',
              'Someone says they recorded you or will share your video unless you pay.',
              'Someone sends a link to "verify your age".',
              'Someone seems under 18: leave at once and report.',
            ],
          },
          {
            title: 'If someone threatens you or asks for money',
            paragraphs: [
              'Stop talking. Do not pay and do not send anything. These threats are usually a bluff. Save the messages or links, use Report user while matched, and report it to your local cybercrime authority (in India, cybercrime.gov.in).',
            ],
          },
          {
            title: 'Privacy habits',
            bullets: [
              'Use a neutral background and keep documents, mail and screens out of view.',
              'Do not share your phone number, address, workplace or social accounts early.',
              'Never record, screenshot or share another person\'s video.',
              'Check your camera and microphone permissions after you leave.',
            ],
          },
          {
            title: 'What Parvah is not',
            paragraphs: [
              'Parvah is a random matching service between real users. It is not a directory of paid performers or a guaranteed adult show. You cannot choose who you are matched with, and nobody can promise you a particular gender or type of conversation.',
            ],
          },
          {
            title: 'Who this is for, and who it is not for',
            paragraphs: [
              'For: adults who want a quick, free way to meet new people by video.',
              'Not for: anyone under 18, or anyone who wants a paid cam show or guaranteed content.',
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
