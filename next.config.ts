import type { NextConfig } from "next";

const mediumPosts = {
  "first-10-days-305-users": "305-people-tried-my-ai-slide-maker-in-10-days-here-is-what-they-actually-did-11e7f289dc0d",
  "first-paying-customer-bought-a-week": "my-first-paying-customer-didnt-buy-the-plan-they-bought-a-week-4243f5245788",
  "cheaper-ai-model-fact-check": "a-cheaper-ai-model-made-my-slide-decks-better-then-it-started-making-things-up-9a90ac61faae",
  "prices-in-emails-promotions-tab": "putting-prices-in-my-emails-sent-them-to-gmails-promotions-tab-740074652758",
  "free-limits-ai-product": "how-i-set-the-free-limits-on-my-ai-product-without-going-broke-7d56509ad37e",
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
        { key: "Strict-Transport-Security", value: "max-age=63072000" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
      ],
    },
  ],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  redirects: async () => [
    ...Object.entries(mediumPosts).map(([slug, path]) => ({
      source: `/blog/${slug}`,
      destination: `https://medium.com/@thisisyashgarg/${path}`,
      permanent: true,
    })),
    { source: "/blog/:slug*", destination: "https://medium.com/@thisisyashgarg", permanent: true },
    { source: "/og-image.png", destination: "/opengraph-image", permanent: true },
  ],
};

export default nextConfig;
