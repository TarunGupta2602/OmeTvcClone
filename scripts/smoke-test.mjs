/**
 * Lightweight smoke checks for SEO + product honesty invariants.
 * Run: npm test
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const { SITE_URL, SITE_NAME, getIceServers } = await import(
  pathToFileURL(join(root, 'lib/constants.js')).href
);
const {
  BLOG_NOINDEX_SLUGS,
  BLOG_REDIRECT_SLUGS,
  blogPostsIndexableList,
  blogPostsMap,
  blogPostsList,
} = await import(pathToFileURL(join(root, 'data/blogPosts.js')).href);
const { BLOG_CATEGORIES } = await import(pathToFileURL(join(root, 'lib/blogCategories.js')).href);

let failed = 0;
function check(name, fn) {
  try {
    fn();
    console.log(`✓ ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`✗ ${name}`);
    console.error(`  ${err.message}`);
  }
}

check('SITE_URL is production domain', () => {
  assert.equal(SITE_URL, 'https://parvah.online');
  assert.equal(SITE_NAME, 'Parvah');
});

check('ICE servers are STUN-only (no TURN)', () => {
  const { iceServers } = getIceServers();
  assert.ok(iceServers.length >= 1);
  assert.ok(iceServers.every((s) => String(s.urls).includes('stun:')));
  assert.ok(iceServers.every((s) => !String(s.urls).includes('turn:')));
  const constantsSrc = readFileSync(join(root, 'lib/constants.js'), 'utf8');
  assert.doesNotMatch(constantsSrc, /NEXT_PUBLIC_TURN/);
});

check('Blog posts and categories exist', () => {
  assert.ok(blogPostsList.length >= 10);
  assert.ok(BLOG_CATEGORIES.length >= 4);
});

check('Noindex blog posts are excluded from public listings', () => {
  assert.ok(BLOG_NOINDEX_SLUGS.has('best-dating-site'));
  assert.ok(blogPostsIndexableList.length < blogPostsList.length);
  assert.ok(blogPostsIndexableList.every((post) => !BLOG_NOINDEX_SLUGS.has(post.slug)));

  const blog = readFileSync(join(root, 'app/blog/page.js'), 'utf8');
  const category = readFileSync(join(root, 'app/blog/category/[category]/page.js'), 'utf8');
  const rss = readFileSync(join(root, 'app/blog/rss.xml/route.js'), 'utf8');
  const sitemap = readFileSync(join(root, 'app/sitemap.js'), 'utf8');
  assert.match(blog, /blogPostsIndexableList/);
  assert.match(category, /blogPostsIndexableList/);
  assert.match(rss, /blogPostsIndexableList/);
  assert.match(sitemap, /blogPostsIndexableList/);
});

check('Redirected blog posts are excluded from public listings', () => {
  const listedSlugs = new Set(blogPostsList.map((post) => post.slug));
  const indexableSlugs = new Set(blogPostsIndexableList.map((post) => post.slug));
  for (const slug of BLOG_REDIRECT_SLUGS) {
    assert.equal(listedSlugs.has(slug), false, `${slug} remains in the blog list`);
    assert.equal(indexableSlugs.has(slug), false, `${slug} remains indexable`);
  }
});

check('Language-practice canonical slug is retained', () => {
  const keptSlug = 'random-video-chat-for-language-practice';
  const redirectSlug = 'language-practice-video-chat';
  const config = readFileSync(join(root, 'next.config.mjs'), 'utf8');

  assert.ok(blogPostsMap[keptSlug], 'Canonical language-practice post is missing');
  assert.ok(blogPostsIndexableList.some((post) => post.slug === keptSlug));
  assert.equal(blogPostsMap[redirectSlug], undefined);
  assert.equal(BLOG_REDIRECT_SLUGS.has(redirectSlug), true);
  assert.equal(BLOG_REDIRECT_SLUGS.has(keptSlug), false);
  assert.match(
    config,
    /\['\/blog\/language-practice-video-chat', '\/blog\/random-video-chat-for-language-practice'\]/
  );
  assert.doesNotMatch(config, /\['\/blog\/random-video-chat-for-language-practice',/);
});

check('OmeTV NSFW guide remains indexable without a redirect', () => {
  const config = readFileSync(join(root, 'next.config.mjs'), 'utf8');
  const slug = 'ometv-nsfw-alternative';
  const post = blogPostsList.find((item) => item.slug === slug);
  assert.ok(post, 'OmeTV NSFW guide is missing from the blog index');
  assert.ok(blogPostsIndexableList.some((item) => item.slug === slug));
  assert.equal(BLOG_REDIRECT_SLUGS.has(slug), false);
  assert.doesNotMatch(config, /source:\s*['"]\/blog\/ometv-nsfw-alternative['"]/);

  const content = readFileSync(join(root, 'data/blogPostsGsc.js'), 'utf8');
  const entry = content.slice(content.indexOf("  'ometv-nsfw-alternative':"));
  const nextEntry = entry.indexOf("\n  '", 4);
  const body = nextEntry < 0 ? entry : entry.slice(0, nextEntry);
  assert.doesNotMatch(body, /\[\]\([^)]*\)/);
});

check('Noindex categories are excluded from sitemap and metadata', () => {
  const sitemap = readFileSync(join(root, 'app/sitemap.js'), 'utf8');
  const category = readFileSync(join(root, 'app/blog/category/[category]/page.js'), 'utf8');
  assert.doesNotMatch(sitemap, /BLOG_CATEGORIES\.map/);
  assert.doesNotMatch(sitemap, /\/blog\/category\/\$\{cat\.slug\}/);
  assert.match(category, /robots:\s*\{\s*index:\s*false,\s*follow:\s*true\s*\}/);
});

check('app/sitemap.js exports default', () => {
  const src = readFileSync(join(root, 'app/sitemap.js'), 'utf8');
  assert.match(src, /export default function sitemap/);
  assert.match(src, /blogPostsIndexableList/);
});

check('NSFW Omegle landing is indexable without a redirect', () => {
  const config = readFileSync(join(root, 'next.config.mjs'), 'utf8');
  const sitemap = readFileSync(join(root, 'app/sitemap.js'), 'utf8');
  const page = readFileSync(join(root, 'app/nsfw-omegle/page.js'), 'utf8');
  assert.doesNotMatch(config, /source:\s*['"]\/nsfw-omegle['"]/);
  assert.match(sitemap, /path:\s*['"]\/nsfw-omegle['"]/);
  assert.doesNotMatch(page, /Popular searches/);
  assert.match(page, /Set boundaries before you match/);
});

check('GTM is not hardcoded in layout', () => {
  const layout = readFileSync(join(root, 'app/layout.js'), 'utf8');
  assert.doesNotMatch(layout, /GTM-MF9GKBNC/);
  assert.doesNotMatch(layout, /googletagmanager\.com\/gtm\.js/);
});

check('CookieConsent supports decline', () => {
  const src = readFileSync(join(root, 'app/components/CookieConsent.js'), 'utf8');
  assert.match(src, /Decline/);
  assert.match(src, /declined/);
});

check('Ads stay age-gated and rate-limited', () => {
  const appShell = readFileSync(join(root, 'app/components/AppShell.js'), 'utf8');
  assert.match(appShell, /AdsterraPopunder/);
  assert.match(appShell, /AdsterraSmartlink/);
  assert.match(appShell, /AdsterraSocialBar/);
  assert.match(appShell, /!isHome && <AdsterraSocialBar/);
  assert.equal(existsSync(join(root, 'app/components/AdsterraSmartlink.js')), true);
  assert.equal(existsSync(join(root, 'app/components/AdsterraBanner300x250.js')), false);
  assert.equal(existsSync(join(root, 'app/components/AdsterraNativeBanner.js')), false);

  const smartlink = readFileSync(join(root, 'app/components/AdsterraSmartlink.js'), 'utf8');
  assert.match(smartlink, /parvah_age_confirmed/);
  assert.match(smartlink, /COOLDOWN/);

  const popunder = readFileSync(join(root, 'app/components/AdsterraPopunder.js'), 'utf8');
  assert.match(popunder, /pointerdown/);
  assert.match(popunder, /parvah_age_confirmed/);
  assert.match(popunder, /chat-lobby-cta, \.chat-btn-next, \.chat-btn-start/);

  const homeSeo = readFileSync(join(root, 'app/components/HomeSEO.js'), 'utf8');
  assert.doesNotMatch(homeSeo, /AdsterraNativeBanner|AdsterraBanner300x250|Sponsored/);
});

check('server validates room membership for messages', () => {
  const src = readFileSync(join(root, 'server.js'), 'utf8');
  assert.match(src, /peersShareRoom/);
  assert.match(src, /send-message/);
});

check('FAQ does not claim report moderation queue', () => {
  const src = readFileSync(join(root, 'app/faq/page.js'), 'utf8');
  assert.doesNotMatch(src, /reviewed by our safety team/i);
  assert.doesNotMatch(src, /your account may be/i);
});

check('Safety copy matches age confirmation and report behavior', () => {
  const src = [
    readFileSync(join(root, 'app/safety/page.js'), 'utf8'),
    readFileSync(join(root, 'app/about/page.js'), 'utf8'),
    readFileSync(join(root, 'data/blogPosts.js'), 'utf8'),
    readFileSync(join(root, 'data/blogPostsExtra.js'), 'utf8'),
  ].join('\n');
  assert.doesNotMatch(src, /age gate filters minors|everyone in the queue is verified as 18/i);
  assert.doesNotMatch(src, /reports feed moderation|moderators depend on reports|manual safety review/i);
  assert.match(src, /not independent age verification/i);
  assert.match(src, /does not send report details/i);
});

check('Blog does not claim Parvah TURN servers exist', () => {
  const src = [
    readFileSync(join(root, 'data/blogPosts.js'), 'utf8'),
    readFileSync(join(root, 'data/blogPostsExtra.js'), 'utf8'),
    readFileSync(join(root, 'data/blogPostsSocial.js'), 'utf8'),
  ].join('\n');
  assert.doesNotMatch(src, /Parvah's TURN servers/i);
  assert.doesNotMatch(src, /moderation queue reviewed/i);
});

check('Chat CSS is split from globals', () => {
  const globals = readFileSync(join(root, 'app/globals.css'), 'utf8');
  const chat = readFileSync(join(root, 'app/chat.css'), 'utf8');
  assert.doesNotMatch(globals, /\.chat-shell\s*\{/);
  assert.match(chat, /\.chat-shell\s*\{/);
  assert.match(globals, /prefers-reduced-motion/);
});

check('Homepage OG is generated; landings keep static JPEG', () => {
  assert.equal(existsSync(join(root, 'app/opengraph-image.js')), true);
  assert.equal(existsSync(join(root, 'app/twitter-image.js')), true);
  assert.equal(existsSync(join(root, 'public/og-image.jpg')), true);
  const home = readFileSync(join(root, 'app/page.js'), 'utf8');
  assert.doesNotMatch(home, /\/og-image\.jpg/);
  const ometv = readFileSync(join(root, 'app/ometv-alternative/page.js'), 'utf8');
  assert.match(ometv, /\/og-image\.jpg/);
  assert.equal(existsSync(join(root, 'app/blog/[slug]/opengraph-image.js')), true);
});

check('HomeSEO sends OmeTV and Omegle searches to the canonical alternative page', () => {
  const src = readFileSync(join(root, 'app/components/HomeSEO.js'), 'utf8');
  assert.match(src, /Omegle and OmeTV alternative/);
  assert.match(src, /href="\/omegle-alternative"/);
  assert.match(src, /href="\/blog\/ometv-nsfw-alternative"/);
  assert.doesNotMatch(src, /\/ometv-alternative/);
});

check('Report user is available only in matched chats and online count is thresholded', () => {
  const controls = readFileSync(join(root, 'app/components/chat/ChatControlBar.js'), 'utf8');
  const lobby = readFileSync(join(root, 'app/components/chat/ChatLobby.js'), 'utf8');
  assert.match(controls, /inRoom && peerId && \([\s\S]*?label="Report user"/);
  assert.match(lobby, /count\s*<\s*5/);
});

check('Round 4 landing images, copy, and chat UI polish', () => {
  const adult = readFileSync(join(root, 'app/adult-video-chat/page.js'), 'utf8');
  const omegle = readFileSync(join(root, 'app/omegle-alternative/page.js'), 'utf8');
  const landing = readFileSync(join(root, 'app/components/SeoLandingPage.js'), 'utf8');
  const controls = readFileSync(join(root, 'app/components/chat/ChatControlBar.js'), 'utf8');
  const chat = readFileSync(join(root, 'app/chat/page.js'), 'utf8');
  const chatCss = readFileSync(join(root, 'app/chat.css'), 'utf8');

  assert.match(adult, /title="Free Adult Video Chat \(18\+\), No Registration"/);
  assert.match(omegle, /There is no single best option\. Parvah is one free browser-based choice/);
  assert.match(omegle, /href: '\/blog\/ometv-nsfw-alternative', label: 'OmeTV NSFW alternative guide'/);
  assert.match(omegle, /Chatroulette and Emerald Chat are other random video chat services\. The same six checks apply to them: age rule, reporting, privacy, account, honesty and device\./);
  assert.match(landing, /from 'next\/image'/);
  assert.match(landing, /loading="lazy"/);
  for (const asset of ['age-confirm.webp', 'chat-controls.webp', 'lobby-queue.webp']) {
    assert.equal(existsSync(join(root, 'public/img', asset)), true, `${asset} is missing`);
  }
  const matchAvailability = 'You are matched as soon as another adult is online. Matching is faster at busy times.';
  const reportAvailability = 'Report user is available during a matched chat';
  assert.equal((adult.match(new RegExp(matchAvailability.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length, 1);
  assert.equal((omegle.match(new RegExp(matchAvailability.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length, 1);
  assert.ok((adult.match(new RegExp(reportAvailability, 'g')) || []).length <= 3);
  assert.ok((omegle.match(new RegExp(reportAvailability, 'g')) || []).length <= 3);

  assert.match(controls, /label="Report user"/);
  assert.match(controls, /label="Block user"/);
  assert.match(controls, /aria-label=\{label\}/);
  assert.match(controls, /title=\{label\}/);
  assert.match(chat, /setStatus\('Connected'\)/);
  assert.doesNotMatch(chat, /Connected to peer \(/);
  assert.match(chatCss, /\.chat-desktop-status\s*\{\s*right:\s*300px;/);
  assert.match(chatCss, /@media \(min-width: 1024px\)[\s\S]*?right: 320px;/);
});

check('Lobby has invite share loop', () => {
  const lobby = readFileSync(join(root, 'app/components/chat/ChatLobby.js'), 'utf8');
  const invite = readFileSync(join(root, 'app/components/chat/InviteShare.js'), 'utf8');
  const inviteLib = readFileSync(join(root, 'lib/invite.js'), 'utf8');
  assert.match(lobby, /InviteShare/);
  assert.match(invite, /WhatsApp/);
  assert.match(inviteLib, /from=invite/);
});

check('GEO/AEO: llms.txt route and honest key facts', () => {
  assert.equal(existsSync(join(root, 'app/llms.txt/route.js')), true);
  const geo = readFileSync(join(root, 'lib/geo.js'), 'utf8');
  assert.match(geo, /WHAT_IS_PARVAH/);
  assert.match(geo, /does not guarantee women/);
  assert.match(geo, /Not a paid cam-girl catalog/);
  const robots = readFileSync(join(root, 'app/robots.js'), 'utf8');
  assert.match(robots, /GPTBot/);
  assert.match(robots, /PerplexityBot/);
  assert.match(robots, /Google-Extended/);
  const seo = readFileSync(join(root, 'lib/seo.js'), 'utf8');
  assert.match(seo, /buildHowToSchema/);
  const homeSeo = readFileSync(join(root, 'app/components/HomeSEO.js'), 'utf8');
  assert.match(homeSeo, /DirectAnswer/);
  const landings = readFileSync(join(root, 'app/components/SeoLandingPage.js'), 'utf8');
  assert.match(landings, /direct-answer/);
  assert.match(landings, /Key facts/);
});

if (failed > 0) {
  console.error(`\n${failed} smoke check(s) failed`);
  process.exit(1);
}
console.log(`\nAll smoke checks passed (${blogPostsList.length} posts available in data)`);
