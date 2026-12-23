// Fails when an old brand name or a hand-rolled brand style comes back.
// The rules themselves are in docs/brand.md.
import { readdirSync, readFileSync } from 'node:fs'

// XT event pages keep their own design, as a record of each event.
const eventPage =
  /^src\/(components\/XT2\d|pages\/xt2\d|components\/ContactUsFormXT2\d)/

const files = [
  ...readdirSync('src', { recursive: true })
    .map((file) => `src/${file.replaceAll('\\', '/')}`)
    .filter((file) => /\.(astro|tsx?|jsx?|mjs|cjs|css|mdx?|json)$/.test(file)),
  'public/styles/tailwind.css',
  'tailwind.config.cjs'
]

const rules = [
  {
    message: 'legacy colour: use `accent`',
    pattern:
      /(?<![\w-])(bg|text|border|fill|stroke|ring|divide|from|via|to|decoration|outline|shadow|caret|placeholder)(-[trblxy])?-juxt(?![\w-])|colors\.juxt(?!\w)/
  },
  {
    message: 'legacy colour token: use `accent`',
    pattern: /(?<![\w-])juxt['"]?\s*:\s*['"]#/,
    only: /^tailwind\.config\.cjs$/
  },
  {
    message: 'legacy button component: use brand/Button',
    pattern: /['"/]Clickable(\.astro)?['"]|careers\/Button/
  },
  {
    message: '`font-brand` is gone: Fira Sans is the default font',
    pattern: /(?<![\w-])font-brand(?![\w-])/
  },
  {
    message: 'old logo: use brand/LogoLockup',
    pattern: /images\/logo(-on-light)?\.svg/,
    // These two form pages keep it, as the event pages do.
    except: /^src\/pages\/(consultation|jdt-tech-roundtable)\.astro$/,
    exceptEventPages: true
  },
  {
    message: 'raw orange hex: use `accent` or `accent-dark`',
    pattern: /#(f4901d|ad6310)([0-9a-f]{2})?(?![0-9a-f])/i,
    // Where the tokens are defined and shown, and diagrams drawn inside posts.
    except:
      /^(tailwind\.config\.cjs|src\/style-guide\/foundations\/Colours\.astro|src\/pages\/blog\/.*\.mdx?)$/,
    exceptEventPages: true
  }
]

// The whole opening tag, so a `>` inside an attribute doesn't cut it short.
function openingTag(text, start) {
  let depth = 0
  let quote = ''
  for (let i = start; i < text.length; i++) {
    const char = text[i]
    if (quote) {
      if (char === quote) quote = ''
    } else if (`'"\``.includes(char)) quote = char
    else if (char === '{') depth++
    else if (char === '}') depth--
    else if (char === '>' && depth === 0) return text.slice(start, i)
  }
  return text.slice(start)
}

const uppercase = /(?<![\w-])uppercase(?![\w-])/

function uppercaseHeadings(text) {
  const tags = [...text.matchAll(/<(h[1-6]|SectionHeading)(?![\w-])/g)].filter(
    (match) => uppercase.test(openingTag(text, match.index))
  )
  const css = [
    ...text.matchAll(/(?<![\w-])h[1-6](?![\w-])[^{}<>;]*\{[^{}]*\}/g)
  ].filter(([block]) =>
    /text-transform:\s*uppercase|@apply[^;}]*(?<![\w-])uppercase/.test(block)
  )
  // Classes that style headings from a wrapper, such as `prose-h2:`.
  const variants = [
    ...text.matchAll(/(prose-h[1-6]|\[&[_>]h[1-6]\]):uppercase(?![\w-])/g)
  ]
  return [...tags, ...css, ...variants].map((match) => match.index)
}

const lineAt = (text, index) => text.slice(0, index).split('\n').length
const failures = []

for (const file of files) {
  const text = readFileSync(file, 'utf8')
  const isEventPage = eventPage.test(file)

  for (const { message, pattern, only, except, exceptEventPages } of rules) {
    if (only && !only.test(file)) continue
    if (except?.test(file) || (exceptEventPages && isEventPage)) continue
    text.split('\n').forEach((line, i) => {
      if (pattern.test(line)) failures.push(`${file}:${i + 1}: ${message}`)
    })
  }

  if (!isEventPage) {
    for (const index of uppercaseHeadings(text)) {
      failures.push(
        `${file}:${lineAt(text, index)}: headings are sentence case: remove \`uppercase\``
      )
    }
  }
}

// A legacy component nobody imports yet would slip past the rules above.
for (const file of files) {
  if (/^src\/components\/(Clickable|careers\/Button)\.astro$/.test(file)) {
    failures.push(`${file}: legacy button component: use brand/Button`)
  }
}

if (failures.length) {
  console.error(failures.join('\n'))
  process.exit(1)
}
console.log('Brand check passed')
