import { parseFrontmatter } from '@astrojs/markdown-remark'
import type { BlogSummary } from '@utils/types'

// Blog layouts list other posts. Importing those posts as modules would be
// circular, because each post imports its layout, so read them as text instead.
const sources = import.meta.glob<string>('/src/pages/blog/{*.mdx,*.md}', {
  eager: true,
  query: '?raw',
  import: 'default'
})

export const blogSummaries = Object.entries(sources).map(
  ([file, source]) =>
    ({
      frontmatter: parseFrontmatter(source).frontmatter,
      url: file.replace(/^\/src\/pages/, '').replace(/\.mdx?$/, '')
    }) as BlogSummary
)
