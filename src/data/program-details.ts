// Details of the charity's program, shown under "Our Programs" on the home
// page. Taken from the charity's own flyer (December 2026). Edit the text here;
// set `programDetails` to null to hide the section.

import { assetPath } from '@/lib/assetPath'

export type ProgramHighlight = {
  /** Short heading for the highlight card. */
  title: string
  /** One or two sentences. */
  text: string
}

export type ProgramDetails = {
  /** Section heading. */
  heading: string
  /** One-line strapline under the heading. */
  strapline: string
  /** Optional photo; wrap its path in assetPath(). */
  photo?: { src: string; alt: string; width: number; height: number }
  highlights: ProgramHighlight[]
  communityNeed: { lines: string[] }
  funding: {
    /** e.g. "Annual funding need: $30,000" */
    total: string
    /** Each line of the cost breakdown. */
    lines: string[]
  }
  support: {
    /** The appeal to sponsors. */
    appeal: string
    /** What a gift pays for. */
    provides: ProgramHighlight[]
    /** Note on tax status shown with the appeal. */
    taxNote: string
  }
}

export const programDetails: ProgramDetails | null = {
  heading: 'Help Older Adults Stay Strong, Mobile, and Independent',
  strapline: 'A research-based healthy aging program',
  photo: {
    src: assetPath('/Images/lshi-group-photo.webp'),
    alt: 'Program members gathered together on the turf at the gym',
    width: 370,
    height: 182,
  },
  highlights: [
    {
      title: 'Research-Based Approach to Healthy Aging',
      text: 'The program is grounded in scientific research demonstrating the benefits of progressive resistance training for older adults, including improved muscular strength, preservation of bone density, reduced risk factors for falls, greater physical independence, and overall health.',
    },
    {
      title: 'Unique Strength-Training Approach',
      text: 'Unlike many senior fitness programs, LSHI emphasizes progressive resistance training, including deadlifts, squats, bench presses, lunges, and upper-body exercises, adapted to individual abilities.',
    },
    {
      title: 'Mobility, Balance, and Independence',
      text: 'The program supports mobility, balance, physical function, fall prevention, osteoporosis intervention, and healthy aging.',
    },
    {
      title: 'Verifiable Benefits',
      text: 'Many members have shown improvements in muscle mass, muscular strength, bone density, cardiovascular health, and other health indicators.',
    },
  ],
  communityNeed: {
    lines: [
      'An established and successful program operating for nearly three years, LSHI serves approximately 30 to 50 older adults. ',
      'Many seniors avoid traditional gyms because they lack guidance, fear injury, feel intimidated, or need accountability and support.',
    ],
  },
  funding: {
    total: 'Annual funding need: $30,000',
    lines: [
      'Gym rental and equipment purchases: $15,720',
      'Trained coaches: $14,280',
      'Cost per participant: $12 to $19 per week',
      'Yearly in-kind costs totaling $10,215 — covering bookkeeping, accounting, grant writing, website maintenance, and one coach — are not included in the funding request',
    ],
  },
  support: {
    appeal:
      'LSHI is seeking support from foundations, businesses, and community partners to help older adults remain strong, mobile, healthy, and independent.',
    provides: [
      { title: 'Coaching', text: 'Two trained coaches' },
      { title: 'Facilities', text: 'Gym access and equipment' },
      { title: 'Participant Access', text: 'Affordable, supportive training' },
      { title: 'Program Growth', text: 'Serve more older adults' },
    ],
    taxNote:
      'Our 501(c)(3) tax-exempt status is currently pending approval with the IRS. Donations are not guaranteed to be tax-deductible at this time.',
  },
}
