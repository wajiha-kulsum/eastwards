import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  redirects: async () => [
    // Both hosts serve the site; keep one indexable. (The host's edge
    // redirect could do this, but keeping it in the repo keeps it portable.)
    {
      source: "/:path*",
      has: [{ type: "host", value: "www.eastwards.co" }],
      destination: "https://eastwards.co/:path*",
      permanent: true,
    },
    // The Identity Security page used to live at its old IAM address.
    {
      source: "/services/identity-and-access-management",
      destination: "/services/identity-security",
      permanent: true,
    },
    // Old addresses of the two pages renamed from the 2027 briefs.
    {
      source: "/services/projects-professional-services",
      destination: "/services/strategic-consulting-project-delivery",
      permanent: true,
    },
    {
      source: "/services/digital-support-services",
      destination: "/services/managed-it-digital-workplace-support",
      permanent: true,
    },
  ],
};

export default nextConfig;
