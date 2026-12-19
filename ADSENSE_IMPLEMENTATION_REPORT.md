# HAND NGO AdSense Remediation Report

## Outcome

The site has been revised to present clearer, source-grounded information about HAND's programs, organization, and contact options. Unsupported counters, testimonials, tax claims, donation allocations, operating promises, and placeholder payment behavior were removed from active pages. The work improves content quality and technical discoverability; it cannot guarantee AdSense approval.

## Changes made

- Restored a visible homepage H1 and meaningful hero copy. Added clear paths to the livelihoods, climate/environment, education, and Digital Udaan pages.
- Reworked About, What We Do, program, statistics, and Digital Udaan content around supplied HAND source material. Replaced counters with descriptions of the approach and program areas.
- Rebuilt the gallery around a small set of local images with descriptive alt text and captions. Removed generic image labels and uncontextualized external media. Dates, places, outcomes, and participant details remain unpublished unless verified.
- Replaced the nonfunctional donation checkout with a transparent contribution enquiry page. Removed the placeholder Razorpay key, unsupported allocations, 80G claim, and unverified beneficiary quote.
- Updated contact and volunteer form validation and notices. Updated Privacy, Cookie, and Terms pages to reflect the code paths and disclose AdSense technologies; linked the internship route to volunteer information.
- Removed unsupported partnership/tax promises and registration claims from shared navigation/footer areas. Added mobile navigation links and accessible labels.
- Corrected the shared page hero H1, page metadata, Open Graph image reference, Organization/Website schema, canonical URLs, `robots.txt`, and sitemap membership. The sitemap now lists actual public routes and does not emit invented modification dates.
- Added structured editorial data models without publishing empty/thin article or story pages.

## Validation

- `npm.cmd run lint` — passed.
- `npx.cmd tsc --noEmit` — passed.
- `npm.cmd run build` — passed; Next.js generated the public route set, program pages, sitemap, and robots file.
- Production server route check — intended pages returned HTTP 200. `/internships` returned HTTP 307 to `/volunteer`.
- `robots.txt`, `sitemap.xml`, and `ads.txt` each returned HTTP 200 locally. The sitemap lists `livelihood`, `climate-change`, and `education`; all three routes returned HTTP 200.
- Homepage HTML check — title, canonical URL, visible H1, and the configured AdSense loader were present.

The build emitted non-blocking notices about stale `baseline-browser-mapping` data and Node's `module.register()` deprecation. The public site was not accessible to the current web reader, so no live deployment or redirect result is claimed.

## Items that remain outside the repository

- Confirm the publisher ID and production domain in the HAND AdSense account. Confirm that AdSense reports the public `ads.txt` as authorized. Matching source code alone does not establish account authorization.
- Deploy the changes, then check public HTTP responses, both host variants and redirects, Googlebot access, canonical tags, sitemap submission, and AdSense crawler status.
- Confirm current programs, organization/legal identity, leadership, partner permissions, photo consent, and any impact figures before adding stronger claims. The required source information is itemized in [the content requirements](CONTENT_REQUIREMENTS_FOR_HAND_NGO.md).
- Confirm data retention, spreadsheet/email access, and the responsible privacy contact. Have HAND's reviewer validate the privacy, cookie, and terms copy.
- If serving personalized ads to users in the EEA, UK, or Switzerland, check the Google-certified CMP requirement and configure a compliant consent flow.
- No AdSense approval, ad serving, revenue eligibility, or policy determination is asserted by this code review.

## Google references

- [Google Publisher Policies](https://support.google.com/adsense/answer/10502938?hl=en)
- [How Google uses information from sites or apps that use its services](https://support.google.com/adsense/answer/7549925)
- [Google guidance on site content](https://support.google.com/adsense/answer/1348695)
- [Google-certified CMP requirements for the EEA, UK, and Switzerland](https://support.google.com/adsense/answer/13554116?hl=en)
- [Google ads.txt guide](https://support.google.com/adsense/answer/12171612)
