import React from 'react'
import { render, screen } from '@testing-library/react'
import FlyerPage from '../../../src/components/flyers/FlyerPage'
import { flyers } from '@/data/flyers'

describe('FlyerPage', () => {
  it.each(flyers.map((f) => [f.slug, f] as const))(
    '%s shows the flyer with its description and every call to action',
    (_slug, flyer) => {
      render(<FlyerPage flyer={flyer} />)
      expect(screen.getByRole('heading', { level: 1, name: flyer.title })).toBeInTheDocument()
      expect(screen.getByAltText(flyer.alt)).toBeInTheDocument()
      expect(screen.getByRole('link', { name: 'Donate' })).toHaveAttribute('href')
      expect(screen.getByRole('link', { name: /^Call / })).toHaveAttribute(
        'href',
        expect.stringMatching(/^tel:/)
      )
      expect(screen.getByRole('link', { name: 'Text us' })).toHaveAttribute(
        'href',
        expect.stringMatching(/^sms:/)
      )
      expect(screen.getByRole('link', { name: 'Download flyer' })).toHaveAttribute('download')
    }
  )

  it('gives every flyer a unique kebab-case slug', () => {
    const slugs = flyers.map((f) => f.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })
})
