import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { flyers, type Flyer } from '@/data/flyers'
import { programDetails } from '@/data/program-details'
import { donateHref, publishedPhone, siteConfig } from '@/lib/site.config'

const BUTTON =
  'inline-flex items-center justify-center min-h-[48px] px-[22px] rounded-[10px] font-[600] text-[1.125rem] lato-font'

// One flyer as its own page: the flyer, a full text description for screen
// readers and search, a download link, and call-to-action buttons.
export default function FlyerPage({ flyer }: { flyer: Flyer }) {
  const phone = publishedPhone()
  const donate = donateHref()
  const donateExternal = /^https:/i.test(donate)
  const others = flyers.filter((f) => f.slug !== flyer.slug)
  const fileName = flyer.image.src.split('/').pop() ?? 'flyer.webp'

  return (
    <div className="pt-[140px] pb-[54px]">
      <BreadcrumbSchema name={flyer.title} path={`/flyers/${flyer.slug}`} />
      <div className="w-[90%] max-w-[1100px] mx-auto">
        <p className="mb-[12px] lato-font">
          <Link href="/flyers" className="text-[#2B627B] underline">
            All flyers
          </Link>
        </p>
        <h1 className="text-[2.25rem] lg:text-[3rem] leading-[110%] mb-[16px] faustina-font">
          {flyer.title}
        </h1>
        <p className="text-[1.25rem] leading-[150%] mb-[28px] lato-font">{flyer.summary}</p>

        <Image
          src={flyer.image.src}
          alt={flyer.alt}
          width={flyer.image.width}
          height={flyer.image.height}
          className="w-full h-auto rounded-[12px] border border-[#2B627B]"
          priority
        />

        <div className="mt-[32px] rounded-[20px] bg-[#2A6682] p-[28px] text-white text-center">
          <p className="text-[1.375rem] font-[600] leading-[140%] mb-[20px] lato-font">
            {flyer.cta}
          </p>
          <div className="flex flex-wrap justify-center gap-[12px]">
            <a
              href={donate}
              {...(donateExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`${BUTTON} bg-white text-[#2A6682]`}
            >
              Donate
            </a>
            {phone && (
              <>
                <a href={`tel:${phone.tel}`} className={`${BUTTON} border-2 border-white`}>
                  Call {phone.display}
                </a>
                <a href={`sms:${phone.tel}`} className={`${BUTTON} border-2 border-white`}>
                  Text us
                </a>
              </>
            )}
            <a
              href={flyer.image.src}
              download={fileName}
              className={`${BUTTON} border-2 border-white`}
            >
              Download flyer
            </a>
          </div>
          {programDetails && (
            <p className="mt-[20px] text-[1rem] italic lato-font">
              {programDetails.support.taxNote}
            </p>
          )}
        </div>

        {others.length > 0 && (
          <div className="mt-[40px]">
            <h2 className="text-[1.75rem] mb-[12px] faustina-font">More flyers</h2>
            <ul className="list-disc pl-[22px] text-[1.125rem] lato-font">
              {others.map((f) => (
                <li key={f.slug}>
                  <Link href={`/flyers/${f.slug}`} className="text-[#2B627B] underline">
                    {f.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-[24px] text-[1.125rem] lato-font">
          <Link href="/#program-details" className="text-[#2B627B] underline">
            Read more about {siteConfig.name}&rsquo;s program
          </Link>
        </p>
      </div>
    </div>
  )
}
