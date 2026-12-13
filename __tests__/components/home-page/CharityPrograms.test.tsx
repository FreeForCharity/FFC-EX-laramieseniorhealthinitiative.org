import React from 'react'
import { render, screen } from '@testing-library/react'
import CharityPrograms from '../../../src/components/home-page/Charity-Programs'
import { programs } from '@/data/programs'
import { asCharitySite, asSupporterSite, restoreSiteConfig } from '../../helpers/site-identity'

describe('CharityPrograms', () => {
  afterEach(restoreSiteConfig)

  it("lists the charity's own programs under #programs", () => {
    asCharitySite()
    const { container } = render(<CharityPrograms />)
    for (const program of programs) {
      expect(screen.getByRole('heading', { level: 3, name: program.title })).toBeInTheDocument()
    }
    expect(container.querySelector('#programs')).not.toBeNull()
  })

  it("stays off the supporting organization's own site", () => {
    asSupporterSite()
    const { container } = render(<CharityPrograms />)
    expect(container).toBeEmptyDOMElement()
  })
})
