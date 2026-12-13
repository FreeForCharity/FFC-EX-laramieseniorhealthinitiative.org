import type { Metadata } from 'next'
import FlyerPage from '@/components/flyers/FlyerPage'
import { flyerBySlug } from '@/data/flyers'
import { pageMetadata } from '@/lib/page-metadata'

const flyer = flyerBySlug('sponsor-our-program')

export const metadata: Metadata = pageMetadata({
  title: flyer.title,
  description: flyer.summary,
  canonical: '/flyers/sponsor-our-program',
})

export default function Page() {
  return <FlyerPage flyer={flyer} />
}
