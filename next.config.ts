import type { NextConfig } from "next";

/**
 * Pages of the earlier surbhimanocha.com that search engines still list.
 * Pages about places in Uttar Pradesh go to their new equivalent. Pages for
 * places outside the state go to the home page, as the practice focuses on UP.
 */
const OLD: [string, string][] = [
  ["my-story", "/about"], ["booking-counseling", "/book"], ["purpose-of-counseling", "/services"], ["provision-of-workshops", "/contact"], ["counselling-blog", "/blog"],
  ["best-counselor-meerut", "/uttar-pradesh/meerut"], ["best-psychologist-meerut", "/"], ["best-child-psychologist-in-meerut", "/services/child-counselling"], ["clinical-psychology-internship-meerut", "/internship"],
  ["best-psychologist-ghaziabad", "/uttar-pradesh/ghaziabad"], ["best-mental-health-therapist-ghaziabad", "/uttar-pradesh/ghaziabad"], ["best-counselor-ghaziabad", "/uttar-pradesh/ghaziabad"], ["child-counselor-in-ghaziabad", "/services/child-counselling/ghaziabad"], ["clinical-psychology-internship-ghaziabad", "/internship/ghaziabad"],
  ["best-psychologist-noida", "/uttar-pradesh/noida"], ["best-mental-health-therapist-noida", "/uttar-pradesh/noida"], ["best-counselor-muzzaffarnagar", "/uttar-pradesh/muzaffarnagar"], ["counselor-in-shamli", "/uttar-pradesh/shamli"],
  ["from-student-stress-to-success-the-role-of-counseling-in-student-mental-health", "/blog/board-exam-stress-meerut-parents-guide"], ["role-of-the-psychologist-in-treating-anxiety-and-depression", "/concerns/depression"], ["the-impact-of-workplace-stress-on-mental-health-how-to-cope-and-thrive", "/concerns/stress-and-burnout"],
  ["best-counselor-dehradun", "/"], ["best-psychologist-dehradun", "/"], ["counselor-in-gwalior", "/"], ["child-counselor-in-vijayawada", "/"], ["clinical-psychology-internship-new-delhi", "/internship"], ["best-mental-health-therapist-new-delhi", "/"], ["therapists-in-new-delhi", "/"],
];

const config: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], localPatterns: [{ pathname: "/images/**" }, { pathname: "/media/**" }] },
  redirects: async () => [{ source: "/concerns", destination: "/services#concerns", permanent: true }, ...OLD.map(([from, destination]) => ({ source: `/${from}`, destination, permanent: true })), { source: "/category/:path*", destination: "/blog", permanent: true }],
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
      ],
    },
    // The vercel.app copy stays out of search results. Only the real domain is indexed.
    { source: "/:path*", has: [{ type: "host", value: ".*\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
  ],
};
export default config;
