import React from 'react'
import { programs } from '@/data/programs'
import { isSupportingOrgSite } from '@/lib/site.config'

// The charity's own programs (src/data/programs.ts). The supporting
// organization's site uses the Our-Programs section instead.
const CharityPrograms = () => {
  if (isSupportingOrgSite() || programs.length === 0) return null

  return (
    <div id="programs" className="py-[52px]">
      <div className="w-[90%] mx-auto max-w-[1280px]">
        <h2 className="font-[400] text-[2.5rem] lg:text-[3rem] leading-[100%] tracking-[0] text-center mb-[50px] faustina-font">
          Our Programs
        </h2>
        <div className="grid gap-[30px] md:grid-cols-2 justify-center">
          {programs.map((program) => (
            <div
              key={program.title}
              className="rounded-[20px] border border-[#2B627B] p-[30px] md:col-span-2 max-w-[900px] mx-auto"
            >
              <h3 className="text-[1.75rem] font-[500] leading-[120%] mb-[16px] text-[#2B627B] faustina-font">
                {program.title}
              </h3>
              <p className="text-[1.25rem] font-[400] leading-[150%] lato-font">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="w-[95%] mt-[50px] mx-auto border border-[#2B627B]"></div>
    </div>
  )
}

export default CharityPrograms
