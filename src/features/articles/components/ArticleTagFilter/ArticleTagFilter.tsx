import { Label } from '@/common/components/Label/Label'

import type { ArticleTag } from '../../types/Article.type'
import { getTagHref } from '../../utils/articleTags'

type ArticleTagFilterProps = {
  tags: ArticleTag[]
  activeTag: string | null
}

/**
 * Tag chips above the news list.
 *
 * Each chip is a plain `<a>`, not a Next `<Link>`: choosing one reloads the
 * page with `?tag=` and the server renders only the matching articles. No
 * filtering happens in the browser, and it works with JavaScript turned off.
 */
export function ArticleTagFilter({ tags, activeTag }: ArticleTagFilterProps) {
  if (tags.length === 0) return null

  const options = [{ value: null, label: 'Все' }, ...tags]

  return (
    <nav aria-label='Фильтр по тегам'>
      <ul className='flex flex-wrap gap-2'>
        {options.map(({ value, label }) => {
          const isActive = value === activeTag

          return (
            <li key={value ?? 'all'}>
              <a
                href={getTagHref(value)}
                aria-current={isActive ? 'page' : undefined}
                className='rounded-full'
              >
                <Label
                  text={label}
                  className={
                    isActive ? 'bg-primary text-white' : 'hover:bg-primary/10'
                  }
                />
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
