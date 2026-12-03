import { render, screen } from '@testing-library/react'

import type { ArticleTag } from '../../types/Article.type'
import { ArticleTagFilter } from './ArticleTagFilter'

const tags: ArticleTag[] = [
  { value: 'community-aa', label: 'Сообщество АА' },
  { value: 'international-assembly', label: 'Международная Ассамблея' },
]

describe('ArticleTagFilter component', () => {
  it('links "Все" and every tag to the matching list', () => {
    render(<ArticleTagFilter tags={tags} activeTag={null} />)

    expect(screen.getByRole('link', { name: 'Все' })).toHaveAttribute(
      'href',
      '/news-and-events',
    )
    expect(screen.getByRole('link', { name: 'Сообщество АА' })).toHaveAttribute(
      'href',
      '/news-and-events?tag=community-aa',
    )
    expect(
      screen.getByRole('link', { name: 'Международная Ассамблея' }),
    ).toHaveAttribute('href', '/news-and-events?tag=international-assembly')
  })

  it('marks "Все" as current when no tag is selected', () => {
    render(<ArticleTagFilter tags={tags} activeTag={null} />)

    expect(screen.getByRole('link', { name: 'Все' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(
      screen.getByRole('link', { name: 'Сообщество АА' }),
    ).not.toHaveAttribute('aria-current')
  })

  it('marks only the selected tag as current', () => {
    render(<ArticleTagFilter tags={tags} activeTag='community-aa' />)

    expect(screen.getByRole('link', { name: 'Сообщество АА' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('link', { name: 'Все' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('renders nothing when there are no tags', () => {
    const { container } = render(
      <ArticleTagFilter tags={[]} activeTag={null} />,
    )

    expect(container).toBeEmptyDOMElement()
  })
})
