import { parseFrontmatter } from '@astrojs/markdown-remark'
import type { BlogSummary } from '@utils/types'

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
