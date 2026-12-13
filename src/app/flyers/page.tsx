import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { flyers } from '@/data/flyers'
import { pageMetadata } from '@/lib/page-metadata'
import { siteConfig } from '@/lib/site.config'

const PAGE_NAME = 'Flyers'
const CANONICAL_PATH = '/flyers'

export const metadata: Metadata = pageMetadata({
  title: PAGE_NAME,
  description: `Printable flyers from ${siteConfig.name}: share them, print them, or use them to support our program.`,
  canonical: CANONICAL_PATH,
})

export default function Flyers() {
  return (
    <div className="pt-[140px] pb-[54px]">
      <BreadcrumbSchema name={PAGE_NAME} path={CANONICAL_PATH} />
      <div className="w-[90%] max-w-[1100px] mx-auto">
        <h1 className="text-[2.25rem] lg:text-[3rem] leading-[110%] mb-[16px] faustina-font">
          Flyers
        </h1>
        <p className="text-[1.25rem] leading-[150%] mb-[32px] lato-font">
          Share, print or download our flyers. Each one has its own page with ways to give and get
          in touch.
        </p>
        <div className="grid gap-[28px] md:grid-cols-2">
          {flyers.map((f) => (
            <Link
              key={f.slug}
              href={`/flyers/${f.slug}`}
              className="block rounded-[20px] border border-[#2B627B] p-[20px] hover:shadow-lg"
            >
              <Image
                src={f.image.src}
                alt=""
                width={f.image.width}
                height={f.image.height}
                className="w-full h-auto rounded-[10px] mb-[16px]"
              />
              <h2 className="text-[1.5rem] leading-[120%] mb-[8px] text-[#2B627B] faustina-font">
                {f.title}
              </h2>
              <p className="text-[1.125rem] leading-[150%] lato-font">{f.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
