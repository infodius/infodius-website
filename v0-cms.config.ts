import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    services: defineCollection({
      label: 'Services',
      schema: z.object({
        title: z.string().min(1),
        category: z.string().min(1),
        description: fields.textarea(),
        slug: z.string().min(1),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
