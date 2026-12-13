import React from 'react'
import { render, screen } from '@testing-library/react'
import ProgramDetails from '../../../src/components/home-page/Program-Details'
import { programDetails } from '@/data/program-details'
import { asCharitySite, asSupporterSite, restoreSiteConfig } from '../../helpers/site-identity'

describe('ProgramDetails', () => {
  afterEach(restoreSiteConfig)

  it('shows the program highlights, funding need and tax note as real text', () => {
    asCharitySite()
    const { container } = render(<ProgramDetails />)
    expect(container.querySelector('#program-details')).not.toBeNull()
    for (const h of programDetails!.highlights) {
      expect(screen.getByRole('heading', { level: 3, name: h.title })).toBeInTheDocument()
    }
    expect(screen.getByText(programDetails!.funding.total)).toBeInTheDocument()
    expect(screen.getByText(programDetails!.support.taxNote)).toBeInTheDocument()
  })

  it("stays off the supporting organization's own site", () => {
    asSupporterSite()
    const { container } = render(<ProgramDetails />)
    expect(container).toBeEmptyDOMElement()
  })
})
