// The media server pages and the guide link to each other through these
// entries. Headings match the privacy page.

export const pages = {
  plex: { href: '/plex/', label: 'Maintainerr for Plex', short: 'Plex' },
  jellyfin: {
    href: '/jellyfin/',
    label: 'Maintainerr for Jellyfin',
    short: 'Jellyfin',
  },
  emby: { href: '/emby/', label: 'Maintainerr for Emby', short: 'Emby' },
  plexGuide: {
    href: '/guides/delete-unwatched-plex-media/',
    label: 'How to delete unwatched Plex media automatically',
    short: 'Plex cleanup guide',
  },
}

export const contentPages = Object.values(pages)

const gradient =
  'text-transparent font-bold bg-clip-text bg-gradient-to-br from-amber-600 to-amber-400 tracking-tight'

export const text = {
  h1: `${gradient} text-3xl md:text-4xl mb-4`,
  h2: `${gradient} text-xl md:text-2xl mt-10 mb-3`,
  lead: 'text-lg text-zinc-200 mb-6',
  p: 'mb-4',
  ul: 'list-disc pl-6 mb-4 space-y-2',
  ol: 'list-decimal pl-6 mb-4 space-y-3',
  // inline-block drops the spaces the formatter leaves inside long links,
  // which the underline would otherwise show.
  link: 'inline-block text-amber-500 hover:text-amber-400 font-semibold underline underline-offset-2',
  // The app's dark primary button. White text passes WCAG AA on both colors.
  button:
    'inline-block text-white font-semibold bg-amber-900 hover:bg-amber-700 transition-colors rounded-md px-4 py-3',
  label: 'font-semibold text-zinc-100',
  code: 'rounded bg-zinc-900 px-1.5 py-0.5 text-sm text-zinc-100',
  pre: 'mb-4 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs sm:text-sm text-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500',
  scroll:
    'overflow-x-auto mb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500',
  table: 'w-full text-left text-sm border-collapse',
  th: 'border-b border-zinc-600 py-2 pr-4 font-semibold text-zinc-100 align-bottom',
  td: 'border-b border-zinc-700 py-2 pr-4 align-top',
}
