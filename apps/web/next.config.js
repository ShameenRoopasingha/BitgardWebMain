/** @type {import('next').NextConfig} */
const nextConfig = {
    poweredByHeader: false,

    // Transpile packages if needed
    transpilePackages: ["@bitgard/database"],

    // Experimental features
    experimental: {
        // Optimize package imports
        optimizePackageImports: ["gsap", "react-icons", "@react-three/drei"],
    },

    // Image configuration
    images: {
        formats: ["image/avif", "image/webp"],
        remotePatterns: [
            {
                protocol: "https",
                hostname: "*.supabase.co",
                pathname: "/storage/v1/object/public/**",
            },
        ],
    },

    async headers() {
        return [
            {
                source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|woff|woff2)",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
            {
                source: "/(.*)",
                headers: [
                    { key: "X-Frame-Options", value: "SAMEORIGIN" },
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
                    { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
                    { key: "X-DNS-Prefetch-Control", value: "off" },
                    { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
                    { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
                ],
            },
        ];
    },

    async redirects() {
        return [
            {
                source: "/products/vehicle-hire",
                destination: "/products/vigil",
                permanent: true,
            },
            {
                source: "/products/vehicle-hire/:path*",
                destination: "/products/vigil/:path*",
                permanent: true,
            },
        ];
    },
};

module.exports = nextConfig;
