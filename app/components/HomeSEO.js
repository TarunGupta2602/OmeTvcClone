import Link from 'next/link';
import DirectAnswer from './DirectAnswer';
import { HOME_FAQS, HOW_TO_START_LINES } from '../../lib/geo';

export default function HomeSEO() {
  return (
    <section className="border-t border-teal-900/10 bg-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-14">
        <DirectAnswer />

        <div className="space-y-4 text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-800/80">
            Free · No signup · 18+
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight">
            Free random video chat — no signup
          </h2>
          <nav className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 text-sm font-semibold text-teal-800" aria-label="Related chats">
            <Link href="/random-video-chat" className="hover:underline">
              Random video chat
            </Link>
            <Link href="/omegle-alternative" className="hover:underline">
              Omegle &amp; OmeTV alternatives
            </Link>
          </nav>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
            No account wall: confirm you are 18+, allow camera, and join the random 1-on-1 queue. You are matched as soon as another adult is online. Matching is faster at busy times.
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 pt-1 text-sm font-semibold text-teal-800">
            <Link href="/random-video-chat" className="hover:underline">
              Random video chat
            </Link>
            <Link href="/omegle-alternative" className="hover:underline">
              Omegle &amp; OmeTV alternatives
            </Link>
            <Link href="/adult-video-chat" className="hover:underline">
              Adult video chat
            </Link>
            <Link href="/chat-with-girls" className="hover:underline">
              Chat with girls
            </Link>
            <Link href="/safety" className="hover:underline">
              Safety guidelines
            </Link>
          </div>
        </div>

        <div className="space-y-10">
          <article className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">Random video chat that starts in the browser</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Random video chat means you are matched with a new person, live, without a profile or a friend request.
              On Parvah it is free: confirm you are 18+, allow the camera, and start. There is no credit pack and no
              email wall. If the chat is not a fit, Next match finds someone else.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Since Omegle shut down in 2023, people are looking for browser-based alternatives that work without app downloads. Parvah uses WebRTC peer-to-peer technology to route video directly between browsers when networks allow it, giving you lower latency and better privacy.
            </p>
          </article>

          <article className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">Video chat with strangers, free and 1-on-1</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Video chat with strangers is a private webcam conversation with someone you have not met. It is not a
              group room and not a text-only app. You see one person, you can type as well as talk, and you leave
              whenever you want.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Many people use random video chat for language practice, making friends, or just casual conversation. The matching is random by design — you meet people you would never algorithmically select. That serendipity is why people keep coming back.
            </p>
          </article>

          <article className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">18+ adult video chat</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Parvah&apos;s adult video chat is the same random 1-on-1 queue, restricted to adults who confirm they are 18 or older. Conversations can be friendly or flirty, but only while both people are comfortable. During a matched chat, either person can press Next match or use Report user. Matching is random, so nobody can promise a particular kind of chat. Read the full rules on{' '}
              <Link href="/adult-video-chat" className="font-semibold text-teal-800 hover:underline">
                adult video chat page
              </Link>{' '}
              and the{' '}
              <Link href="/safety" className="font-semibold text-teal-800 hover:underline">
                safety guidelines
              </Link>
              .
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              During a matched chat, the Messages panel supports text; Mute/Unmute and Camera off/on are available. Use Stop or End session to leave, and Report user is available while matched.
            </p>
          </article>

          <article className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">Omegle and OmeTV alternative</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Omegle shut down in November 2023, and many of its users moved to alternatives such as OmeTV. Parvah is a browser-only option: no app, no account, random 1-on-1 matching for adults, a Next match button and a Report user button during a matched chat. Before you pick any alternative, the{' '}
              <Link href="/omegle-alternative" className="font-semibold text-teal-800 hover:underline">
                Omegle alternative page
              </Link>{' '}
              lists what to check, and the{' '}
              <Link href="/blog/ometv-nsfw-alternative" className="font-semibold text-teal-800 hover:underline">
                OmeTV NSFW alternative guide
              </Link>{' '}
              covers the adults-only version of that choice.
            </p>
          </article>

          <article className="space-y-3">
            <h2 id="home-guides-heading" className="text-2xl font-bold text-slate-900">Guides</h2>
            <ul className="grid gap-2 text-sm sm:grid-cols-2">
              {[
                ['how-to-report-inappropriate-users', 'How to Report Inappropriate Users on Video Chat'],
                ['how-to-stay-safe-on-video-chat-platforms', 'How to Stay Safe on Video Chat Platforms: Essential Tips'],
                ['is-random-video-chat-safe-2026', 'Is Random Video Chat Safe in 2026?'],
                ['privacy-guide-random-video-chat', 'Privacy Guide for Random Video Chat'],
                ['fix-webcam-not-working-video-chat', 'Webcam Not Working on Video Chat? Fix It in 5 Minutes'],
                ['webrtc-connection-failed-troubleshooting', 'WebRTC Connection Failed: Troubleshooting Guide'],
                ['browser-camera-permission-guide', 'Browser Camera Permission Guide for Video Chat'],
                ['how-to-use-parvah', 'How to Use Parvah: Free Random Video Chat (No Signup)'],
              ].map(([slug, title]) => (
                <li key={slug}>
                  <Link href={`/blog/${slug}`} className="font-semibold text-teal-800 hover:underline">
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </article>

          <article className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">What to say in your first video chat</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              A relaxed, friendly greeting can make it easier to start a conversation. Here are a few low-pressure openers:
            </p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>“Hey — where are you chatting from, roughly?”</li>
              <li>“You caught me mid-evening. Good time or should I let you skip?”</li>
              <li>“Quick check — is my audio coming through okay?”</li>
              <li>“What brings you to random video chat today?”</li>
              <li>“I&apos;m new here — how does this usually go for you?”</li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">
              Skip the demand for socials, photos, or money. People who want a conversation will stay for a normal hello. For more conversation tips, check out our guide on{' '}
              <Link href="/blog/talk-to-strangers-video-chat" className="font-semibold text-teal-800 hover:underline">
                how to talk to strangers on video chat
              </Link>
              .
            </p>
          </article>

          <article className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">Tips for better video chat matches</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Small setup changes make a big difference in how long people stay:
            </p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><strong>Lighting:</strong> Face a lamp or ring light. Avoid having a bright window behind you — it silhouettes your face.</li>
              <li><strong>Camera angle:</strong> Position the camera at eye level. Looking down at the camera is unflattering.</li>
              <li><strong>Background:</strong> A clean, neutral background works best. Cluttered rooms can be distracting.</li>
              <li><strong>Audio:</strong> Use headphones if possible. It reduces echo and makes conversation clearer.</li>
              <li><strong>Eye contact:</strong> Look at the camera, not yourself on the screen. It feels more natural to the other person.</li>
            </ul>
          </article>

          <div className="pt-4 border-t border-teal-900/10">
            <p className="text-xs text-slate-500">Last reviewed: 27 December 2026</p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-900">Why people use this random video chat</h3>
            <p className="text-sm text-slate-600">One clear reason per point — skip anytime, no account wall.</p>
          </div>
          <ul className="space-y-7">
            {[
              {
                title: 'Random stranger matching',
                desc: 'You are matched as soon as another adult is online. Matching is faster at busy times.',
              },
              {
                title: 'No signup friction',
                desc: 'No email, credits, or profile setup — confirm 18+ and start random video chat.',
              },
              {
                title: 'Privacy + safety tools',
                desc: 'Peer-to-peer WebRTC, Next match, Stop, End session and Report user controls, and clear community rules for adults.',
              },
            ].map((item, i) => (
              <li key={item.title} className="grid gap-2 sm:grid-cols-[3rem_1fr] sm:gap-6">
                <span className="font-[family-name:var(--font-source-serif)] text-2xl text-teal-800/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4 className="text-base font-bold text-slate-900 mb-1">{item.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">How it works</h3>
            <ol className="space-y-3 text-sm text-slate-600">
              {HOW_TO_START_LINES.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-teal-800 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <Link href="/about" className="inline-block text-sm font-semibold text-teal-800 hover:underline">
              About the platform →
            </Link>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Frequently Asked Questions</h3>
            <div className="space-y-4">
              {HOME_FAQS.slice(1, 8).map((faq) => (
                <div key={faq.q} className="space-y-1.5">
                  <p className="text-sm font-bold text-slate-900">{faq.q}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
            <Link href="/faq" className="inline-block text-sm font-semibold text-teal-800 hover:underline">
              View all FAQs →
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
