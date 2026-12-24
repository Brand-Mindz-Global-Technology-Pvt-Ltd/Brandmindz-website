/** @type {import('next').NextConfig} */
const nextConfig = {
  // A separate output directory keeps isolated staging builds away from existing build artifacts.
  ...(process.env.BRANDMINDZ_STAGING_BUILD === 'true' ? { distDir: '.next-case-study-staging' } : {}),
  allowedDevOrigins: ['192.168.1.34'],
  typescript: {
    ignoreBuildErrors: true,
    ...(process.env.BRANDMINDZ_STAGING_BUILD === 'true' ? { tsconfigPath: 'tsconfig.case-study-staging.json' } : {}),
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/digital-marketing-agency-in-tirunelveli.html',
        destination: '/digital-marketing-agency-in-tirunelveli',
        permanent: true,
      },
      { source: '/api/media-kit/white-logo', destination: '/media-kit/logos/Brand-Mindz-White-Logo.webp', permanent: false },
      { source: '/api/media-kit/white-logo-transparent', destination: '/media-kit/logos/Brand-Mindz-White-Logo-Transparent.png', permanent: false },
      { source: '/api/media-kit/black-logo', destination: '/media-kit/logos/Brand-Mindz-Black-Logo.webp', permanent: false },
      { source: '/api/media-kit/black-logo-transparent', destination: '/media-kit/logos/Brand-Mindz-Black-Logo-Transparent.png', permanent: false },
      { source: '/api/media-kit/founder-profile', destination: '/media-kit/founder/Brand-Mindz-Founder-Profile.pdf', permanent: false },
      { source: '/api/media-kit/founder-formal', destination: '/media-kit/founder/R-Vasanth-Kumar-Formal-Portrait.webp', permanent: false },
      { source: '/api/media-kit/founder-office', destination: '/media-kit/founder/R-Vasanth-Kumar-Office-Portrait.webp', permanent: false },
      { source: '/api/media-kit/founder-speaking', destination: '/media-kit/founder/R-Vasanth-Kumar-Speaking.webp', permanent: false },
      { source: '/api/media-kit/founder-podium', destination: '/media-kit/founder/R-Vasanth-Kumar-Keynote.webp', permanent: false },
    ]
  },
}

export default nextConfig
