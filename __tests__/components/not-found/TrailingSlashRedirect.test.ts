import { trailingSlashTarget } from '@/components/not-found/TrailingSlashRedirect'

describe('trailingSlashTarget', () => {
  it('drops a trailing slash and keeps query and hash', () => {
    expect(trailingSlashTarget('/base/flyers/', '?a=1', '#top')).toBe('/base/flyers?a=1#top')
  })

  it('leaves paths without a trailing slash alone', () => {
    expect(trailingSlashTarget('/base/missing')).toBeNull()
  })

  it('never redirects the root', () => {
    expect(trailingSlashTarget('/')).toBeNull()
    expect(trailingSlashTarget('//')).toBeNull()
  })
})
