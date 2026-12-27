# PRD: RANGAT Digital v1

## Goal
Show all 15 packages, prove quality with demos, collect orders, and deliver customer celebration websites from one app.

## Users
- Buyer (mostly on mobile, from Instagram/WhatsApp)
- Guest who opens a celebration link
- Admin (founder) who manages orders and sites

## Public pages
| Route | Content |
|---|---|
| / | Hero with live name preview, 5 occasions, demos, how it works, popular packages, FAQ, order CTA |
| /[category] | 5 pages: demos, 3 packages, comparison table, FAQ |
| /packages | All 15 with occasion tabs |
| /demos, /demos/[id] | Demo gallery and full demo (sample names) |
| /order | Steps: occasion, package, details, review |
| /about, /contact, /privacy, /terms, /refund | Info and policies |
| /w/[slug] | Customer celebration website |

Data for packages: docs/packages.ts (exact; do not change prices or features).

## Order flow
1. Visitor picks a package and fills name, WhatsApp number, occasion date, notes, consent.
2. Order saved, order number shown, WhatsApp chat opens with a prefilled message.
3. Payment is manual (UPI) in v1. Online gateway is v2.
4. Admin collects photos/videos, builds the site, shares preview, counts revisions, publishes.

## Celebration site blocks (switched on by package)
hero, countdown, duration counter, message, gallery, story, timeline, events, map, video, music,
surprise reveal, gift opening, love letters, QR, share.
- Photo limits follow the package.
- Music starts only after a tap, with a mute button.

## Admin
Login, dashboard (orders by status), order detail, site editor, uploads, preview, publish/unpublish, expiry date, enquiries.

## Not in v1
Self-serve builder, customer login, RSVP, online payment.

## Success
Order in under 2 minutes on a phone; Lighthouse mobile 90+ (performance, accessibility, SEO) on marketing pages.

## Owner must decide
- Delivery days for Premium Wedding.
- Revision count for Silver packages and Gold Wedding.
- Hosting renewal price after year 1.
- Who pays for a custom domain.
- What "Personalized URL" means (v1: rangat domain/w/chosen-name).
- Refund and advance-payment rules.

## Blocks by tier (cumulative; docs/packages.ts wins if anything differs)
| Occasion | Silver | Gold adds | Premium adds |
|---|---|---|---|
| Birthday | hero, countdown, gallery 5, message | music, video, gallery 15, surprise | gallery 30, more videos, story, custom theme, chosen URL |
| Wedding | hero, couple, countdown, events, map, gallery 10 | story, music, video, QR, gallery 30, many functions | gallery 50, schedule navigation, custom domain |
| Anniversary | hero, countdown, duration counter, message, gallery 5 | story, timeline, music, video, surprise, gallery 15 | gallery 30, more videos, memories, custom theme, chosen URL |
| Love story | hero, story, dates, memories, music, gallery 10 | timeline, letters, video, surprise, gallery 25 | gallery 50, journey, more memory sections, custom theme, chosen URL |
| Surprise | hero, one message, reveal button, gallery 5 | animated reveal, music, video, gallery 15, custom theme | gift opening, several reveals, story, gallery 30, chosen URL |

## States every screen needs
Loading, empty, error with a next step, success. Forms keep typed values after an error.
