// The charity's printable flyers. Each one gets its own page at
// /flyers/<slug> (a folder under src/app/flyers/ with that slug) with the
// flyer, a download link and call-to-action buttons, and is listed on /flyers.
// To add a flyer: put the image in public/Images/, add an entry here, and add a
// page folder plus a sitemap entry (src/app/sitemap.ts) for its slug.

import { assetPath } from '@/lib/assetPath'

export type Flyer = {
  /** URL segment under /flyers, kebab-case. */
  slug: string
  /** Page heading and card title. */
  title: string
  /** One-sentence summary for the card and the page's meta description. */
  summary: string
  /** Flyer image; wrap its path in assetPath(). */
  image: { src: string; width: number; height: number }
  /** Full description of what the flyer shows, for screen readers. */
  alt: string
  /** The call to action shown above the buttons. */
  cta: string
}

export const flyers: Flyer[] = [
  {
    slug: 'healthy-aging-program',
    title: 'Help Older Adults Stay Strong, Mobile, and Independent',
    summary:
      'Our research-based strength-training program for older adults in Laramie: what it does, who it serves and what it costs.',
    image: { src: assetPath('/Images/lshi-flyer-program.webp'), width: 1254, height: 704 },
    alt: 'LSHI flyer: Help Older Adults Stay Strong, Mobile, and Independent. A research-based healthy aging program built on progressive resistance training, adapted to individual abilities, supporting mobility, balance and fall prevention, with members showing gains in muscle mass, strength and bone density. LSHI serves about 30 to 40 older adults and has run for nearly three years. Annual funding need: $30,000 (gym rental and equipment $20,000, two trained coaches $8,400, administration $1,600), or $14 to $19 per participant per week. Photos show members training at the gym.',
    cta: 'Help keep older adults in Laramie strong. Give, sponsor a participant, or share this flyer.',
  },
  {
    slug: 'sponsor-our-program',
    title: 'Sponsor Healthy Aging in Laramie',
    summary:
      'For foundations, businesses and community partners: what your support provides and how to reach us.',
    image: { src: assetPath('/Images/lshi-flyer-support.webp'), width: 1236, height: 370 },
    alt: 'LSHI sponsor flyer: LSHI is seeking support from foundations, businesses, and community partners to help older adults remain strong, mobile, healthy, and independent. Your support helps provide coaching (two trained coaches), facilities (gym access and equipment), participant access (affordable, supportive training) and program growth (serving more older adults). For sponsorship and giving, call or text 307-760-3579. Our 501(c)(3) tax-exempt status is pending approval with the IRS; donations are not guaranteed to be tax-deductible at this time.',
    cta: 'Partner with us. Sponsorships fund coaches, gym time and access for more older adults.',
  },
]

export function flyerBySlug(slug: string): Flyer {
  const flyer = flyers.find((f) => f.slug === slug)
  if (!flyer) throw new Error(`No flyer with slug "${slug}" in src/data/flyers.ts`)
  return flyer
}
