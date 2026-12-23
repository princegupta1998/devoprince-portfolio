import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const isPreview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: { formats: ["image/avif", "image/webp"] },
  experimental: { optimizePackageImports: ["motion"], inlineCss: true },
  async headers() {
    return [
      { source: "/:path*", headers: [...securityHeaders, ...(isPreview ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : [])] },
      ...["/favicon.ico", "/favicon-96.png", "/icon.svg", "/apple-icon.png"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, must-revalidate" }],
      })),
      { source: "/work/:file(.*\\.(?:jpg|jpeg|png|webp|avif))", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async redirects() {
    return [
      // vercel.app copy → main domain (avoids duplicate content in Google)
      { source: "/:path*", has: [{ type: "host", value: "devoprince.vercel.app" }], destination: "https://devoprince.com/:path*", permanent: true },
      { source: "/services/speed-optimisation", destination: "/services/website-speed-optimization", permanent: true },
      { source: "/services/seo", destination: "/services/seo-services", permanent: true },
      { source: "/services/store-management", destination: "/services/shopify-woocommerce-store-management", permanent: true },
      { source: "/services/ai-automation", destination: "/services/ai-automation-services", permanent: true },
      // common old-site URLs
      { source: "/project", destination: "/work", permanent: true },
      { source: "/project/:path*", destination: "/work", permanent: true },
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/home", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
