import { blogOrigin } from './scripts/blog-origin.cjs'

/** @type {import('next').NextConfig} */

// The app (sign-up lives there). Keep in sync with lib/appLink.ts.
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://beta.practicepapers.io').replace(/\/+$/, '')

const nextConfig = {
    async rewrites() {
        return [
            { source: '/blog/', destination: blogOrigin + '/' },
            { source: '/blog/:slug/', destination: blogOrigin + '/:slug/' },
            { source: '/blog/:path+', destination: blogOrigin + '/:path+' },
        ]
    },
    trailingSlash: true,
    async redirects() {
        // The old Tally waitlist page now goes straight to app sign-up.
        // Next.js forwards the incoming query string (utm_*, fbclid, gclid, ref) to the destination.
        return [
            { source: '/beta', destination: `${APP_URL}/auth/signup`, permanent: true },
            { source: '/beta/', destination: `${APP_URL}/auth/signup`, permanent: true },
        ]
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com',
            },
            {
                protocol: 'https',
                hostname: 'ik.imagekit.io',
            },
        ],
    },
}

export default nextConfig
