import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { programDetails } from '@/data/program-details'
import { isSupportingOrgSite, publishedPhone } from '@/lib/site.config'

// The charity's program in detail (src/data/program-details.ts): what it does,
// the need it meets, what it costs, and how to support it. Hidden on the
// supporting organization's own site and when no details are set.
const ProgramDetails = () => {
  const d = programDetails
  if (isSupportingOrgSite() || !d) return null
  const phone = publishedPhone()

  return (
    <div id="program-details" className="py-[52px]">
      <div className="w-[90%] mx-auto max-w-[1280px]">
        <h2 className="font-[400] text-[2.25rem] lg:text-[3rem] leading-[110%] tracking-[0] text-center mb-[16px] faustina-font">
          {d.heading}
        </h2>
        <p className="text-center text-[1.375rem] italic text-[#2B627B] mb-[40px] lato-font">
          {d.strapline}
        </p>

        {d.photo && (
          <Image
            src={d.photo.src}
            alt={d.photo.alt}
            width={d.photo.width}
            height={d.photo.height}
            className="mx-auto mb-[40px] rounded-[16px] w-full max-w-[370px] h-auto"
            loading="lazy"
          />
        )}

        <div className="grid gap-[24px] md:grid-cols-2">
          {d.highlights.map((h) => (
            <div key={h.title} className="rounded-[20px] border border-[#2B627B] p-[24px]">
              <h3 className="text-[1.5rem] font-[500] leading-[120%] mb-[12px] text-[#2B627B] faustina-font">
                {h.title}
              </h3>
              <p className="text-[1.125rem] leading-[150%] lato-font">{h.text}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-[24px] md:grid-cols-2 mt-[24px]">
          <div className="rounded-[20px] bg-[#EEF5EA] p-[24px]">
            <h3 className="text-[1.5rem] font-[500] leading-[120%] mb-[12px] text-[#2B627B] faustina-font">
              Community Need
            </h3>
            <ul className="list-disc pl-[22px] text-[1.125rem] leading-[150%] lato-font">
              {d.communityNeed.lines.map((line, i) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[20px] bg-[#FDF4E3] p-[24px]">
            <h3 className="text-[1.5rem] font-[500] leading-[120%] mb-[12px] text-[#2B627B] faustina-font">
              Funding Need
            </h3>
            <p className="text-[1.125rem] font-[700] leading-[150%] lato-font">{d.funding.total}</p>
            <ul className="list-disc pl-[22px] text-[1.125rem] leading-[150%] lato-font">
              {d.funding.lines.map((line, i) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-[40px] rounded-[20px] bg-[#2A6682] p-[28px] text-white">
          <p className="text-[1.375rem] font-[600] leading-[140%] text-center mb-[24px] lato-font">
            {d.support.appeal}
          </p>
          <h3 className="text-[1.5rem] font-[500] text-center mb-[16px] faustina-font">
            Your Support Helps Provide
          </h3>
          <ul className="grid gap-[16px] grid-cols-2 lg:grid-cols-4 text-center">
            {d.support.provides.map((p) => (
              <li key={p.title} className="lato-font">
                <span className="block text-[1.25rem] font-[700]">{p.title}</span>
                <span className="block text-[1rem]">{p.text}</span>
              </li>
            ))}
          </ul>
          {phone && (
            <p className="mt-[24px] text-center text-[1.25rem] font-[600] lato-font">
              For sponsorship and giving, call or text{' '}
              <a href={`tel:${phone.tel}`} className="underline">
                {phone.display}
              </a>
            </p>
          )}
          <p className="mt-[16px] text-center text-[1rem] italic lato-font">{d.support.taxNote}</p>
          <p className="mt-[16px] text-center text-[1.125rem] lato-font">
            <Link href="/flyers" className="underline font-[600]">
              See and share our flyer
            </Link>
          </p>
        </div>
      </div>
      <div className="w-[95%] mt-[50px] mx-auto border border-[#2B627B]"></div>
    </div>
  )
}

export default ProgramDetails
