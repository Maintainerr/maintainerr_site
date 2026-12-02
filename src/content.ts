// The media server pages link to each other and fill the Documentation menu
// through these entries. Headings match the privacy page.

export const pages = {
  plex: { href: '/plex/', label: 'Maintainerr for Plex', short: 'Plex' },
  jellyfin: {
    href: '/jellyfin/',
    label: 'Maintainerr for Jellyfin',
    short: 'Jellyfin',
  },
  emby: { href: '/emby/', label: 'Maintainerr for Emby', short: 'Emby' },
}

const docs = 'https://docs.maintainerr.info'

// Where each server page sends readers next: the docs, which hold the steps.
export const docsLinks = (server: 'plex' | 'jellyfin' | 'emby') => [
  { href: `${docs}/installation/`, label: 'Install Maintainerr' },
  {
    href: `${docs}/configuration/#${server}`,
    label: `Connect ${pages[server].short}`,
  },
  { href: `${docs}/rules/`, label: 'How rules work' },
  { href: `${docs}/test-media/`, label: 'Test a rule on one item' },
]

export const contentPages = Object.values(pages)

const gradient =
  'text-transparent font-bold bg-clip-text bg-gradient-to-br from-accent-from to-accent-to tracking-tight'

export const text = {
  h1: `${gradient} text-3xl md:text-4xl mb-4`,
  h2: `${gradient} text-xl md:text-2xl mt-10 mb-3`,
  lead: 'text-lg text-fg mb-6',
  p: 'mb-4',
  ul: 'list-disc pl-6 mb-4 space-y-2',
  ol: 'list-decimal pl-6 mb-4 space-y-3',
  // inline-block drops the spaces the formatter leaves inside long links,
  // which the underline would otherwise show.
  link: 'inline-block text-link hover:text-link-hover font-semibold underline underline-offset-2',
  // The app's dark primary button. White text passes WCAG AA on both colors.
  button:
    'inline-block text-white font-semibold bg-amber-900 hover:bg-amber-700 transition-colors rounded-md px-4 py-3',
  label: 'font-semibold text-fg',
  code: 'rounded bg-code px-1.5 py-0.5 text-sm text-fg',
  pre: 'mb-4 overflow-x-auto rounded-lg bg-code p-4 text-xs sm:text-sm text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-link',
  scroll:
    'overflow-x-auto mb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-link',
  table: 'w-full text-left text-sm border-collapse',
  th: 'border-b border-line py-2 pr-4 font-semibold text-fg align-bottom',
  td: 'border-b border-line py-2 pr-4 align-top',
}
