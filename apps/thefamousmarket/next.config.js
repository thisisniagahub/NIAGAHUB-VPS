/** @type {import('next').NextConfig} */
const nextConfig = {
    // Ignore ESLint during builds for faster deployment
    eslint: {
        ignoreDuringBuilds: true,
    },
    // Ignore TypeScript errors during builds
    typescript: {
        ignoreBuildErrors: true,
    },
    // Experimental features for better Turbopack support
    experimental: {
        // Enable server actions
        serverActions: {
            bodySizeLimit: '2mb',
        },
    },
}

module.exports = nextConfig
