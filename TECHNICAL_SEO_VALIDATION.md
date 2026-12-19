# HAND NGO Technical SEO Validation

Validation used the local production build served at `http://127.0.0.1:3111` after the source changes.

## Build and code checks

| Check | Result |
|---|---|
| `npm.cmd run lint` | Passed |
| `npx.cmd tsc --noEmit` | Passed |
| `npm.cmd run build` | Passed |
| Local route checks | All listed public routes returned HTTP 200, except the intentional internship redirect |

## Local HTTP results

| Path | Result |
|---|---|
| `/` | 200 |
| `/about-us` | 200 |
| `/contact` | 200 |
| `/cookie-policy` | 200 |
| `/digital-udaan` | 200 |
| `/domains/livelihood` | 200 |
| `/domains/climate-change` | 200 |
| `/domains/education` | 200 |
| `/donate` | 200 |
| `/gallery` | 200 |
| `/internships` | 307 redirect to `/volunteer` |
| `/partners` | 200 |
| `/privacy-policy` | 200 |
| `/terms-of-service` | 200 |
| `/volunteer` | 200 |
| `/robots.txt` | 200 |
| `/sitemap.xml` | 200 |
| `/ads.txt` | 200 |

The generated `robots.txt` allows public crawling, disallows `/api/`, and points to `https://www.handngo.org/sitemap.xml`. The sitemap uses the same canonical host, lists existing routes including all three program slugs, and omits `lastModified` because verified publication dates are not available. The local `ads.txt` contains `google.com, pub-2251062339725063, DIRECT, f08c47fec0942fa0`, which matches the publisher ID in the configured AdSense script.

The homepage HTML includes a title, canonical link, visible H1, and a single configured AdSense `Script` component. Next.js renders a preload as well as the script reference for that component; this is not a second source-level AdSense configuration.

## Limits of this validation

- These checks cover the local production build, not the deployed host. The available web reader could not load `https://www.handngo.org/`, `/ads.txt`, `/robots.txt`, or `/sitemap.xml` during this pass.
- Host redirects, TLS/CDN behavior, deployed headers, mobile layout, Googlebot access, AdSense crawler access, account ownership, and AdSense's ads.txt authorization state remain unverified.
- The live site had previously been observed with old content that differed from this working tree. Recheck the public pages after deployment to make sure this build is actually serving.
