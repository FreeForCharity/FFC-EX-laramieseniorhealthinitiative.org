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
    title: 'Help Laramie Seniors Stay Strong, Mobile, and Independent',
    summary:
      'Our research-based healthy aging program for older adults in Laramie: what it does, who it serves, what it costs and how you can support it.',
    image: { src: assetPath('/Images/lshi-flyer.webp'), width: 1103, height: 1426 },
    alt: 'LSHI flyer: Help Laramie Seniors Stay Strong, Mobile, and Independent. A research-based healthy aging program. The program is grounded in scientific research on progressive resistance training for older adults, including improved muscular strength, preservation of bone density, reduced risk factors for falls, greater physical independence and overall health. Training includes deadlifts, squats, bench presses, lunges and upper-body exercises adapted to individual abilities, and supports mobility, balance, physical function, fall prevention, osteoporosis intervention and healthy aging. Many members have shown improvements in muscle mass, muscular strength, bone density, cardiovascular health and other health indicators. Established for nearly three years, LSHI serves 30 to 40 seniors from their mid-50s to their 90s. Annual funding need: $30,000 (gym rental and equipment purchases $20,000, two trained coaches $8,400, estimated program administration fees $1,600), or $14 to $19 per participant per week. With funding available through December 2026, donations and grants will help sustain the program in 2027 and beyond. LSHI is seeking support from foundations, businesses and community partners; your support helps provide coaching, facilities, participant access and program growth. For sponsorship and giving, call or text 307-760-3579. Our 501(c)(3) tax-exempt status is currently pending approval with the IRS; donations are not guaranteed to be tax-deductible at this time. Photos show members smiling and training at the gym.',
    cta: 'Help keep Laramie seniors strong. Give, sponsor a participant, or share this flyer.',
  },
]

export function flyerBySlug(slug: string): Flyer {
  const flyer = flyers.find((f) => f.slug === slug)
  if (!flyer) throw new Error(`No flyer with slug "${slug}" in src/data/flyers.ts`)
  return flyer
}
