// Copyright 2026 AlgoUniversity YC S21
// SPDX-License-Identifier: Apache-2.0
const SITE_URL = import.meta.env.VITE_SITE_URL || "https://algoquest.ai";

export async function loader() {
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
