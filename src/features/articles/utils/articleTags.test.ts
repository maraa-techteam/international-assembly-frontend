import type { ArticleTag } from '../types/Article.type'
import { getTagHref, parseTagParam } from './articleTags'

const tags: ArticleTag[] = [
  { value: 'community-aa', label: 'Сообщество АА' },
  { value: 'international-assembly', label: 'Международная Ассамблея' },
]

describe('parseTagParam', () => {
  it('reads a known tag', () => {
    expect(parseTagParam('community-aa', tags)).toBe('community-aa')
  })

  it('uses the first value when the param is repeated', () => {
    expect(
      parseTagParam(['international-assembly', 'community-aa'], tags),
    ).toBe('international-assembly')
  })

  it.each([
    ['missing', undefined],
    ['empty', ''],
    ['unknown', 'no-such-tag'],
    ['a label instead of a value', 'Сообщество АА'],
    ['a different case', 'Community-AA'],
  ])('falls back to no filter when %s', (_, value) => {
    expect(parseTagParam(value, tags)).toBeNull()
  })

  it('falls back to no filter when the CMS returned no tags', () => {
    expect(parseTagParam('community-aa', [])).toBeNull()
  })
})

describe('getTagHref', () => {
  it('links to the filtered list for a tag', () => {
    expect(getTagHref('community-aa')).toBe('/news-and-events?tag=community-aa')
  })

  it('links to the unfiltered list for no tag', () => {
    expect(getTagHref(null)).toBe('/news-and-events')
  })

  it('encodes characters that are not safe in a query string', () => {
    expect(getTagHref('a&b c')).toBe('/news-and-events?tag=a%26b%20c')
  })
})
