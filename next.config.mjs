/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/community-guidelines',
        destination: '/safety',
        permanent: true,
      },
      {
        source: '/chat',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/omegle-alternatives-why-strangerlive-is-better',
        destination: '/blog/omegle-alternatives-why-parvah-is-better',
        permanent: true,
      },
      // Girls pages -> /chat-with-girls
      {
        source: '/video-chat-with-girls',
        destination: '/chat-with-girls',
        permanent: true,
      },
      {
        source: '/girls-video-chat',
        destination: '/chat-with-girls',
        permanent: true,
      },
      // Omegle alternative pages -> /omegle-alternative
      {
        source: '/omegle-alternative-india',
        destination: '/omegle-alternative',
        permanent: true,
      },
      {
        source: '/omegle-alternative-usa',
        destination: '/omegle-alternative',
        permanent: true,
      },
      {
        source: '/omegle-alternative-uk',
        destination: '/omegle-alternative',
        permanent: true,
      },
      {
        source: '/omegle-alternative-canada',
        destination: '/omegle-alternative',
        permanent: true,
      },
      {
        source: '/ometv-alternative',
        destination: '/omegle-alternative',
        permanent: true,
      },
      {
        source: '/chatroulette-alternative',
        destination: '/omegle-alternative',
        permanent: true,
      },
      {
        source: '/emerald-chat-alternative',
        destination: '/omegle-alternative',
        permanent: true,
      },
      {
        source: '/omegle-alternatives',
        destination: '/omegle-alternative',
        permanent: true,
      },
      {
        source: '/omegle-free',
        destination: '/omegle-alternative',
        permanent: true,
      },
      // 18+ chat pages -> /adult-video-chat
      {
        source: '/hot-video-chat',
        destination: '/adult-video-chat',
        permanent: true,
      },
      {
        source: '/dirty-talk-video-chat',
        destination: '/adult-video-chat',
        permanent: true,
      },
      {
        source: '/omegle-adult',
        destination: '/adult-video-chat',
        permanent: true,
      },
      {
        source: '/omegle-18',
        destination: '/adult-video-chat',
        permanent: true,
      },
      {
        source: '/nsfw-video-chat',
        destination: '/adult-video-chat',
        permanent: true,
      },
      {
        source: '/free-adult-video-chat',
        destination: '/adult-video-chat',
        permanent: true,
      },
      {
        source: '/video-chat-18',
        destination: '/adult-video-chat',
        permanent: true,
      },
      // No signup pages -> /no-signup-video-chat
      {
        source: '/anonymous-video-chat',
        destination: '/no-signup-video-chat',
        permanent: true,
      },
      // General random chat pages -> /random-video-chat
      {
        source: '/video-chat-with-strangers',
        destination: '/random-video-chat',
        permanent: true,
      },
      {
        source: '/talk-to-strangers',
        destination: '/random-video-chat',
        permanent: true,
      },
      {
        source: '/live-video-chat',
        destination: '/random-video-chat',
        permanent: true,
      },
      {
        source: '/free-webcam-chat',
        destination: '/random-video-chat',
        permanent: true,
      },
      {
        source: '/late-night-video-chat',
        destination: '/random-video-chat',
        permanent: true,
      },
      {
        source: '/meet-people-online',
        destination: '/random-video-chat',
        permanent: true,
      },
      {
        source: '/random-cam-chat',
        destination: '/random-video-chat',
        permanent: true,
      },
      {
        source: '/random-video-call',
        destination: '/random-video-chat',
        permanent: true,
      },
      {
        source: '/videochat',
        destination: '/random-video-chat',
        permanent: true,
      },
      // Consolidated blog posts -> final landing pages or canonical guides
      ...[
        ['/blog/18-plus-video-chat', '/adult-video-chat'],
        ['/blog/best-adult-video-chat-sites-2026', '/adult-video-chat'],
        ['/blog/adult-webcam-chat-free-no-signup', '/adult-video-chat'],
        ['/blog/talk-to-strangers-18-plus-video', '/adult-video-chat'],
        ['/blog/nsfw-video-chat-with-strangers-18-plus', '/adult-video-chat'],
        ['/blog/ometv-nsfw-alternative', '/omegle-alternative'],
        ['/blog/omegle-alternative-india', '/omegle-alternative'],
        ['/blog/best-ometv-alternative-free-browser', '/omegle-alternative'],
        ['/blog/what-replaced-omegle-in-2026', '/blog/best-omegle-alternatives-2026'],
        ['/blog/omegle-alternatives-why-parvah-is-better', '/blog/best-omegle-alternatives-2026'],
        ['/blog/flirty-video-chat-online-free-guide', '/flirty-video-chat'],
        ['/blog/how-to-flirt-on-random-video-chat', '/flirty-video-chat'],
        ['/blog/free-video-chat-with-girls-online', '/chat-with-girls'],
        ['/blog/free-video-chat-strangers-no-signup', '/no-signup-video-chat'],
        ['/blog/free-random-cam-chat', '/random-video-chat'],
        ['/blog/how-to-talk-to-strangers-online-video-chat', '/blog/talk-to-strangers-video-chat'],
        ['/blog/random-video-chat-for-language-practice', '/blog/language-practice-video-chat'],
        ['/blog/make-real-friends-random-video-chat', '/blog/meet-new-people-online-video-chat'],
      ].map(([source, destination]) => ({
        source,
        destination,
        statusCode: 301,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: '/sitemap.xml',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
          { key: 'Content-Type', value: 'application/xml; charset=utf-8' },
        ],
      },
      {
        source: '/blog/covers/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/blog/:slug/opengraph-image',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
