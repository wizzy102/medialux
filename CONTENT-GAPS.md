# Content gaps

Everything the site needs from Medialux that we don't have yet. Each gap shows up on the site as a visible `TODO(content)` placeholder. Text drafted by us and waiting for review is marked `DRAFT(fr)`.

## Business facts

- [ ] Opening hours (contact page, JSON-LD). No street address: Medialux doesn't publish one
- [ ] Public email address
- [ ] Service area (Quebec only; which cities and regions exactly?)
- [ ] Founding year (to write "depuis 19XX" instead of "over 25 years")
- [ ] In-house equipment and capacity (CNC router, letter bender, paint booth, install truck or lift)
- [ ] Do you handle municipal sign permits? In which cities?
- [ ] Electrical certifications (CSA / UL), only if confirmed
- [ ] Team names, roles and photos (with permission)
- [ ] WhatsApp or text: used for customers or not?
- [x] Main phone number: 514 917 4723 (confirmed from the Instagram bio; drop 517 887 4723)

## Logo

- [ ] Logo redrawn as a clean SVG (`scripts/build-logo.py`, files in `public/brand/`). Medialux approves it side by side with the current logo.
- [ ] Keep "by HAROUN DESIGN" in the new lockup or not?
- [x] Favicon: the amber square-Kufic mark on black, generated from the redrawn logo.

## Projects and photos

- [ ] Original photo files (camera roll, not Instagram downloads), at least 12 projects
- [ ] At least 4 day/night pairs of the same sign
- [ ] At least 10 shop-floor photos (fabrication, install)
- [ ] Written permission from each client to show their storefront and name
- [ ] `photos-inventory.csv` filled in

## Copy

- [ ] Quebec French copywriter for all marketing copy (English is adapted from French)
- [ ] Owner approval of the home headline (draft in plan Section 7.1)
- [ ] Real Google reviews (name, date, link), if any

## Pricing and process

- [ ] Real duration ranges for each process step (visit, design, fabrication, install). Placeholder ranges are on the site now: 1 week, 2–6 weeks, 2–3 weeks, 1 day
- [ ] Warranty terms

## Per project (shown as "À confirmer" on the site)

For Le Cro Magnon, LSDE and the Medialux LED neon:

- [ ] City and install year
- [ ] Lighting type (front-lit, halo-lit, …), materials and size
- [ ] Full project story: the brief, the constraints, what was built (2–4 short paragraphs)
- [ ] Client permission (Le Cro Magnon and LSDE are pending)
- [ ] Which client logos on the shop wall may be shown (Medialux neon photo)

## Answers only Medialux can give

- [ ] FAQ: permits (needed? who files them? timelines by city), build and install time, warranty, repairs of existing signs
- [ ] Check the typical lifespan and energy figures on sign type pages (industry ranges for now, in src/data/signTypes.ts)
- [ ] Reply time to quote requests ("within one business day"?)
- [ ] Budget ranges in the quote form: keep, change or remove
- [ ] Shop page: which fabrication steps happen in-house, and with which machines

## Privacy policy (Law 25)

- [ ] Name, title and contact of the person in charge of personal information
- [ ] Where form data and photos are stored (hosting and email providers, country)
- [ ] How long requests and photos are kept
- [ ] Analytics tool, if any
- [ ] Legal review of the policy and of the Bill 96 guide (marked "not legal advice")

## Photos needed, by page

Every grey frame marked "Photo à venir" names the photo it is waiting for. In short:

- Home: the featured project by day and by night (same spot), 3 fabrication photos (returns, LED modules, acrylic faces)
- Each sign type: one lit example
- Shop: 7 steps (design, cutting, bending returns, LEDs and wiring, painting, checking, installation)
- Beyond signs: 2 photos for each of logos, print, vehicle lettering, window vinyl, banners/awnings
- Bill 96 guide: one before/after pair of an adapted sign
- 404: a sign with a burnt-out letter, if one exists
