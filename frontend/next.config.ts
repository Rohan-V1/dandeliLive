import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // The components in pages/ are also served at old addresses; send visitors and search engines to the real pages.
  async redirects() {
    return [
      { source: "/Home/home", destination: "/", permanent: true },
      { source: "/Resorts/BudgetStay/budgetStay", destination: "/resorts/budget-stay", permanent: true },
      { source: "/Resorts/PremiumStay/premiumStay", destination: "/resorts/premium-stay", permanent: true },
      { source: "/Resorts/LuxuryStay/luxuryStay", destination: "/resorts/luxury-stay", permanent: true },
      { source: "/Resorts/RiversideStay/riversideStay", destination: "/resorts/riverside-stay", permanent: true },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
