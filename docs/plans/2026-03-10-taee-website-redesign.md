# TAEE Website Redesign - Design Document

## Overview

Rebuild the Texas Association for Environmental Education (taee.org) website from WordPress/Divi to a modern static site. The current site suffers from thin/outdated content and a dated visual design. The new site will prioritize compelling content, fast performance, and easy maintenance.

## Organization Context

- **Name:** Texas Association for Environmental Education (TAEE)
- **Type:** Nonprofit
- **Mission:** Supports and promotes a community of environmental educators in Texas
- **Existing assets:** Active social media presence and email newsletter
- **Site management:** Volunteer-managed; content updates must be straightforward

## Technical Stack

| Component | Choice | Rationale |
|-----------|--------|-----------|
| Framework | Astro | Content-focused, fast builds, minimal JS, Markdown-native |
| Styling | Tailwind CSS | Utility-first, pairs well with Astro, easy to maintain |
| Content | Markdown files in repo | Version-controlled, no CMS dependency, simple to edit |
| Hosting | Cloudflare Pages | Free tier, global CDN, fast, no server management |
| Deployment | GitHub Actions → Cloudflare Pages | Push to main triggers build and deploy |
| Repository | GitHub | Version history, PR-based content review |

## Project Structure

```
taee/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions → Cloudflare Pages
├── src/
│   ├── content/
│   │   ├── board/                  # One .md per board member
│   │   │   ├── jane-doe.md         # frontmatter: name, role, org, photo, order
│   │   │   └── ...
│   │   ├── programs/               # One .md per program
│   │   │   ├── certification.md
│   │   │   └── ...
│   │   └── config.ts               # Astro content collection schemas
│   ├── layouts/
│   │   ├── BaseLayout.astro        # HTML shell, nav, footer
│   │   └── PageLayout.astro        # Standard page with hero + content
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── BoardCard.astro         # Photo + name + role + bio card
│   │   ├── ProgramCard.astro
│   │   ├── StatBar.astro           # Impact numbers strip
│   │   └── CTASection.astro        # Reusable call-to-action block
│   ├── pages/
│   │   ├── index.astro             # Homepage
│   │   ├── leadership.astro        # Board & officers (reads board/ collection)
│   │   ├── membership.astro
│   │   ├── programs.astro          # Lists all programs from collection
│   │   ├── conference.astro
│   │   ├── donations.astro
│   │   ├── certification.astro
│   │   ├── history.astro
│   │   ├── awards.astro
│   │   ├── equity-statement.astro
│   │   ├── links.astro
│   │   └── literacy-plan.astro
│   ├── assets/
│   │   └── images/
│   │       ├── board/              # Board member headshots
│   │       ├── conference/         # Event photos
│   │       ├── programs/           # Program-related images
│   │       └── hero/               # Hero/banner images
│   └── styles/
│       └── global.css              # Tailwind imports + any custom styles
├── public/
│   ├── favicon.ico
│   └── og-image.png               # Social sharing image
├── astro.config.mjs
├── tailwind.config.mjs
├── package.json
└── README.md
```

## Color Palette

Carry forward the existing brand colors with minor refinements:

| Name | Hex | Usage |
|------|-----|-------|
| Navy | #1e4a71 | Primary text, headers, footer background |
| Green | #78be21 | Accent, buttons, links, highlights |
| Light Green | #89c120 | Hover states, secondary accents |
| Cream | #fffbe2 | Page background |
| White | #ffffff | Card backgrounds, contrast sections |
| Dark Gray | #333333 | Body text |

## Typography

| Element | Font | Weight | Notes |
|---------|------|--------|-------|
| Headings | Jost | 600-700 | Carried from current site |
| Body | Open Sans | 400 | Carried from current site |
| Navigation | Barlow Condensed | 600 | Uppercase, carried from current site |

All fonts loaded via Google Fonts with appropriate fallbacks.

## Page Designs

### 1. Homepage (`index.astro`)

**Hero Section:**
- Headline: "Building Texas's Community of Environmental Educators"
- Subhead: 1-2 sentences on TAEE's purpose
- Two CTA buttons: "Become a Member" + "Explore Our Programs"
- Nature/environment background image with dark overlay for text readability

**Three Impact Pillars:**
Row of three cards:
1. **Professional Development** — brief description → links to Programs
2. **Certification** — brief description → links to Certification page
3. **Community & Conference** — brief description → links to Conference

**Stats Bar:**
Horizontal strip with key numbers:
- "X+ Members"
- "Y Years Serving Texas"
- "Z Certified Educators"
(Replace with real numbers)

**Upcoming Events / News:**
- Highlight next conference or key date
- Keeps homepage feeling current without constant updates

**Bottom CTA:**
- "Join the movement. Become a TAEE member today."
- Membership button

### 2. Leadership (`leadership.astro`)

**Header:**
- Title: "Meet Our Board"
- Intro paragraph about TAEE governance

**Officers Section:**
- Grid of BoardCard components (President, VP, Secretary, Treasurer)
- Each card: headshot, name, title, organization, 2-3 sentence bio

**Board Members Section:**
- Same card grid for remaining board members

**Content collection schema (`board/*.md` frontmatter):**
```yaml
name: "Jane Doe"
role: "President"           # President, VP, Secretary, Treasurer, Board Member
organization: "Texas Parks & Wildlife"
photo: "./jane-doe.jpg"     # relative path to headshot
order: 1                    # display order
bio: "Jane has been an environmental educator for 15 years..."
```

**Bottom CTA:**
- "Interested in serving?" → links to Board Application page

### 3. Membership (`membership.astro`)

**Why Join Section:**
- Value-first messaging (not price-first)
- Benefits: networking, professional development, conference discounts, certification support, newsletter

**Membership Tiers:**
- Side-by-side cards for each tier
- Each: name, annual price, what's included
- "Join Now" button on each

**Member Testimonial:**
- 1-2 pull quotes from current members

**FAQ:**
- Who can join?
- Is membership tax-deductible?
- How do I renew?

### 4. Programs (`programs.astro`)

**Generated from `programs/*.md` content collection.**

Each program rendered as a section with:
- Program name and description
- Who it's for
- How to participate
- Photos from past events (if available)
- Link to certification page where relevant

**Content collection schema (`programs/*.md` frontmatter):**
```yaml
title: "Workshop Series"
summary: "One-line description"
audience: "K-12 educators"
image: "./workshop.jpg"
order: 1
```

### 5. Conference (`conference.astro`)

**If upcoming conference announced:**
- Date, location, registration link
- Session highlights / keynote speakers
- Schedule overview

**If no upcoming conference:**
- Highlights and photos from the most recent conference
- "Stay tuned for next year" with newsletter signup

**Always present:**
- Photo gallery from past events
- Testimonial from past attendee

### 6. Donations (`donations.astro`)

**Impact Lead:**
- "Your support helps train the next generation of environmental educators across Texas"

**Specific Impact Examples:**
- "$50 sponsors a teacher's conference registration"
- "$100 funds a classroom environmental education kit"
- (Use real examples from TAEE)

**Donation Action:**
- Prominent button/link to donation platform (PayPal, Stripe, or existing processor)
- Note tax-deductible status (501(c)(3) info)

### 7. Remaining Pages

These carry over existing content with improved formatting:
- **Certification** — Texas Certified Environmental Educator program details
- **History** — TAEE's history and milestones
- **Awards** — Award descriptions + link to application, past recipients
- **Equity Statement** — TAEE's equity and inclusion commitment
- **Links** — Resource links for environmental educators
- **Literacy Plan** — Texas Natural Resource/Environmental Literacy Plan

## Shared Components

### Header (`Header.astro`)
- TAEE logo (left)
- Navigation links (right): Home, About (dropdown: Leadership, History, Equity Statement), Programs, Conference, Membership, Donations
- Mobile: hamburger menu

### Footer (`Footer.astro`)
- TAEE logo + tagline
- Quick links column
- Contact info column
- Social media icons (link to existing accounts)
- Newsletter signup (email input + button)
- Copyright + 501(c)(3) statement

### Hero (`Hero.astro`)
- Reusable hero banner for all pages
- Props: title, subtitle, background image, CTA buttons (optional)

### CTASection (`CTASection.astro`)
- Reusable call-to-action block
- Props: heading, body text, button text, button link, background color

## Deployment Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy dist --project-name=taee
```

## Content Migration Checklist

Content to extract from the current WordPress site and convert to Markdown:

- [ ] Homepage copy (rewrite per design above)
- [ ] Board member names and roles → create `board/*.md` files
- [ ] Collect headshots from each board member (action item: send request)
- [ ] Collect 2-3 sentence bios from each board member
- [ ] Program descriptions → create `programs/*.md` files
- [ ] Conference information (current + past highlights)
- [ ] Membership tier details and pricing
- [ ] Certification program details
- [ ] Organization history
- [ ] Equity statement text
- [ ] Awards program details + past recipients
- [ ] Resource links
- [ ] Literacy plan content
- [ ] Donation platform link/embed info
- [ ] Social media account URLs
- [ ] TAEE logo files (SVG preferred)
- [ ] Hero/banner images
- [ ] Event photos for gallery use

## Implementation Priority

1. **Scaffold** — Astro project, Tailwind, layouts, header/footer, deploy pipeline
2. **Homepage** — Hero, pillars, stats, CTA sections
3. **Leadership** — Board collection + card grid (high priority per stakeholder)
4. **Membership** — Benefits, tiers, join CTA
5. **Programs** — Program collection + detail sections
6. **Conference** — Event info or past highlights
7. **Donations** — Impact messaging + donation link
8. **Remaining pages** — Certification, history, awards, equity, links, literacy plan
9. **Polish** — Responsive testing, SEO meta tags, OG images, favicon
10. **DNS cutover** — Point taee.org to Cloudflare Pages
