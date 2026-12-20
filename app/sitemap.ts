import type { MetadataRoute } from 'next'
import { cms } from '@/lib/cms'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 const staticRoutes = ['', '/services', '/solutions', '/industries', '/about', '/contact', '/academic-project-assistance']
 const entries = await cms.getEntries('services')
 const services = entries.filter(entry => entry.data.status === 'published').map(entry => `/services/${entry.slug}`)
 return [...staticRoutes, ...services].map(route => ({ url: `https://infodius.in${route}`, lastModified: new Date(), changeFrequency: 'monthly', priority: route === '' ? 1 : .7 }))
}
