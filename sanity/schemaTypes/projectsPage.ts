import { defineField, defineType } from 'sanity'

export const projectsPage = defineType({
  name: 'projectsPage',
  title: 'Projects Page Settings',
  type: 'document',
  fields: [
    defineField({ name: 'kicker', title: 'Kicker Text', type: 'string', description: 'e.g., PORTFOLIO' }),
    defineField({ name: 'heading', title: 'Page Heading', type: 'string' }),
    defineField({ name: 'description', title: 'Page Description', type: 'text' }),
    defineField({ name: 'allFilterLabel', title: '"All" filter label', type: 'string', description: 'e.g. "All work"' }),
    
    // --- NEW "PLAYLIST" FIELD ---
    defineField({
      name: 'projectList',
      title: 'Arranged Projects (Playlist)',
      description: 'Only the projects listed here appear on the Work page and homepage, in this order. Drag to reorder; remove one to hide it from the site. A new project will not show until you add it here.',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'project' }] }],
    }),
  ],
})