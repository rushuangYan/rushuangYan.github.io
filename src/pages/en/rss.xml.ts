import { buildRss } from '../../lib/rss'

export async function GET({ site }: { site: URL | undefined }) {
  return buildRss('en', site)
}
