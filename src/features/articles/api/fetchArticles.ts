import { CMS_REVALIDATE_SECONDS } from '@/config/isr'
import { readItems, withOptions } from '@directus/sdk'

import directus from '../../../common/lib/directus'

type FetchArticlesOptions = {
  /** Only return articles with this tag. Omit it to get every article. */
  tag?: string | null
}

export async function fetchArticles({ tag }: FetchArticlesOptions = {}) {
  try {
    return await directus.request(
      withOptions(
        readItems('article', {
          ...(tag ? { filter: { tag: { _eq: tag } } } : {}),
          // Newest first, so the list page and the home page teaser both lead
          // with the most recent news.
          sort: ['-date_created'],
          fields: [
            'id',
            'slug',
            'title',
            'date_updated',
            'date_created',
            'content',
            'image',
            'perex',
            'tag',
            {
              related_articles: [
                'id',
                {
                  related_article_id: [
                    'title',
                    'perex',
                    'image',
                    'date_created',
                  ],
                },
              ],
            },
          ],
        }),
        {
          next: {
            revalidate: CMS_REVALIDATE_SECONDS,
            tags: ['cms', 'cms:article'],
          },
        },
      ),
    )
  } catch (error) {
    throw new Error(
      `Failed to fetch articles${tag ? ` with tag "${tag}"` : ''}: ${error instanceof Error ? error.message : String(error)}`,
    )
  }
}
