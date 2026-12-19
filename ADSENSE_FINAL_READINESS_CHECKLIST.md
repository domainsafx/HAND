# HAND NGO AdSense Final Readiness Checklist

The repository remediation and local production checks are complete. Finish these checks with HAND's source records and account access before treating the public site as ready for another AdSense review.

## HAND content and trust

- [ ] Confirm the public and legal organization name, status, founding/history details, office address, leadership, and official social profiles.
- [ ] Confirm which listed programs are active, their approved descriptions, availability, locations, and dates.
- [ ] Supply dated and defined records before adding participant counts, income/employment results, environmental outcomes, or other impact metrics.
- [ ] Confirm participant/child photo and video permissions; provide verified captions, locations, dates, and media credits where appropriate.
- [ ] Confirm partner names and logo permissions.
- [ ] Confirm privacy contact, data retention, Apps Script sheet access, and email handling; have the responsible HAND reviewer check the legal pages.
- [ ] If online donations are to be accepted, supply the live payment flow, verification and receipt process, and current tax documentation before restoring donation checkout or tax statements.

## AdSense and deployment

- [ ] Verify `ca-pub-2251062339725063` and the exact production domain in the HAND AdSense account.
- [ ] Deploy the reviewed build and verify that `https://www.handngo.org/` and `https://handngo.org/` resolve consistently to the chosen canonical host.
- [ ] Check deployed status and content for every page in `sitemap.xml`; submit the sitemap in Search Console.
- [ ] Open the deployed `/ads.txt` and verify that AdSense marks the site as authorized. Source-file syntax and local HTTP 200 do not prove account authorization.
- [ ] Verify Googlebot and AdSense crawler access to the homepage, program pages, policy pages, and `ads.txt`.
- [ ] If serving personalized ads to users in the EEA, UK, or Switzerland, configure a Google-certified CMP that meets Google's applicable consent requirements.
- [ ] Recheck the live site for old or conflicting content, empty ad placements, broken links, and any unsupported claims before requesting review.

AdSense review and account status can only be determined by Google. This checklist does not predict or guarantee approval.
