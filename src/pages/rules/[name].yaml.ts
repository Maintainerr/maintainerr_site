import type { APIRoute, GetStaticPaths } from 'astro'

// The starter rules on the server pages, as files for the app's Upload YAML.
export const getStaticPaths = (() => {
  const files = import.meta.glob<string>('../../rules/*.yaml', {
    query: '?raw',
    import: 'default',
    eager: true,
  })
  return Object.entries(files).map(([path, body]) => ({
    params: { name: path.split('/').pop()!.replace('.yaml', '') },
    props: { body },
  }))
}) satisfies GetStaticPaths

export const GET: APIRoute = ({ props }) =>
  new Response(props.body, { headers: { 'Content-Type': 'application/yaml' } })
