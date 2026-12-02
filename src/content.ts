// One entry per media server. The server pages (src/pages/[server].astro) and
// the Documentation menu are built from these, so the three stay alike.
export const pages = {
  plex: {
    href: '/plex/',
    label: 'Maintainerr for Plex',
    short: 'Plex',
    title: 'Clean up your Plex library automatically - Maintainerr',
    description:
      'Remove the Plex movies and shows nobody watches, after a wait you choose, and show what is leaving on Plex home. Two popular rules to import as YAML.',
    lead: 'Sign in with your Plex admin account and pick your server. Maintainerr puts what your rules match in a collection, and deletes each item once it has been there for the days you choose.',
    uses: [
      'Who watched what and when, the date added, ratings, and the labels, collections, playlists and watchlists an item is in.',
      "The collection shows up in Plex and can be a row on everyone's home screen, so people see what is leaving. Posters can show the date an item leaves.",
      'Tautulli or Tracearr can add more watch history.',
      'Deletes go through the Radarr or Sonarr server the rule names, or through Plex when it names none or that server does not have the item.',
    ],
  },
  jellyfin: {
    href: '/jellyfin/',
    label: 'Maintainerr for Jellyfin',
    short: 'Jellyfin',
    title: 'Clean up your Jellyfin library automatically - Maintainerr',
    description:
      'Remove the Jellyfin movies and shows nobody watches, using Jellyfin, Streamystats or Tracearr watch data. Two popular rules to import as YAML.',
    lead: 'Give Maintainerr your Jellyfin address and an API key. It puts what your rules match in a collection, and deletes each item once it has been there for the days you choose.',
    uses: [
      'Who watched what and when, including plays that stopped early, the date added, favorites, tags and ratings.',
      'The collection shows up in Jellyfin, and posters can show the date an item leaves.',
      'Streamystats or Tracearr can add more watch history, and Streamystats adds watchlists.',
      "Deletes go through the Radarr or Sonarr server the rule names, or through Jellyfin when it names none or that server does not have the item. Jellyfin then removes the item's folder with its subtitles and extras, or only the file when movies share a folder.",
    ],
  },
  emby: {
    href: '/emby/',
    label: 'Maintainerr for Emby',
    short: 'Emby',
    title: 'Clean up your Emby library automatically - Maintainerr',
    description:
      'Remove the Emby movies and shows nobody watches, after a wait you choose. Maintainerr connects to your Emby server directly. Two popular rules to import as YAML.',
    lead: 'Give Maintainerr your Emby address and an API key, or sign in with an admin user of your Emby server (not Emby Connect). It puts what your rules match in a collection, and deletes each item once it has been there for the days you choose.',
    uses: [
      'Who watched what and when, including plays that stopped early, the date added, favorites, tags and ratings.',
      'The collection shows up in Emby, and posters can show the date an item leaves.',
      'Tracearr can add more watch history.',
      "Deletes go through the Radarr or Sonarr server the rule names, or through Emby when it names none or that server does not have the item. Emby then removes the item's folder with its subtitles and extras, or only the file when movies share a folder.",
    ],
  },
}

export type Server = keyof typeof pages

export const contentPages = Object.values(pages)

// Two popular movie rules on the community server (ids 23 and 18), exported
// for each server by Maintainerr 3.33.0 to src/rules/<server>-<slug>.yaml.
// More popular rules are left out on purpose: 19 counts a missing rating as 0,
// and 14 uses a Radarr property that 3.33.0 no longer has.
// src/assets/rules/<server>-<slug>.png shows each in the rule editor.
export const starterRules = [
  {
    slug: 'watched-requests',
    title: 'Watched requests and forgotten movies',
    needs: 'Seerr',
    intro: 'A movie goes into the collection when any of these is true:',
    conditions: [
      'The person who requested it in Seerr has watched it, and it was downloaded more than 30 days ago.',
      'It was requested in Seerr and downloaded more than 60 days ago.',
      'It was last watched more than a year ago.',
      'Nobody has finished watching it, and it was added more than two years ago.',
    ],
    caption:
      'The first of its four sections in the rule editor. Import is at the top right.',
  },
  {
    slug: 'unwatched-400-days',
    title: 'Movies nobody has watched for 400 days',
    needs: '',
    intro: 'A movie goes into the collection when either of these is true:',
    conditions: [
      'Nobody has finished watching it, and it was added more than 400 days ago.',
      'It was last watched more than 400 days ago.',
    ],
    caption:
      'Both of its sections in the rule editor. Import is at the top right.',
  },
]

const gradient =
  'text-transparent font-bold bg-clip-text bg-gradient-to-br from-accent-from to-accent-to tracking-tight'

export const text = {
  h1: `${gradient} text-3xl md:text-4xl mb-4`,
  h2: `${gradient} text-xl md:text-2xl mt-10 mb-3`,
  h3: 'text-lg font-semibold text-fg mb-1',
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
  buttonSmall:
    'inline-block text-sm text-white font-semibold bg-amber-900 hover:bg-amber-700 transition-colors rounded-md px-3 py-2',
  pre: 'mt-3 overflow-x-auto rounded-lg bg-code p-4 text-xs sm:text-sm text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-link',
}
