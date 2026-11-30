import { defineArrayMember, defineField, defineType } from 'sanity'

export const about = defineType({
  name: 'about',
  title: 'About Us',
  type: 'document',
  fields: [
    defineField({
      name: 'kicker',
      title: 'Label',
      type: 'string',
      description: 'The small pill above the heading, e.g. "About us".',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'e.g. “Our Story”',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'string',
      description: 'A short, catchy line under the heading',
    }),
    defineField({
      name: 'mainDescription',
      title: 'Main description',
      type: 'text',
      rows: 8,
      description: 'Primary story copy (use blank lines between paragraphs)',
    }),
    defineField({
      name: 'featuredImage',
      title: 'Featured image',
      type: 'image',
      description: 'Team or group photo',
      options: { hotspot: true },
    }),
    defineField({ name: 'valuesKicker', title: 'Values label', type: 'string', description: 'e.g. "What we stand for"' }),
    defineField({ name: 'valuesHeading', title: 'Values heading', type: 'string' }),
    defineField({ name: 'teamKicker', title: 'Team label', type: 'string', description: 'Optional. Shown above the team section once team members are added, e.g. "Our team".' }),
    defineField({ name: 'teamHeading', title: 'Team heading', type: 'string', description: 'Optional. e.g. "The people behind the work."' }),
    defineField({
      name: 'teamMembers',
      title: 'Team members',
      type: 'array',
      description: 'Leave empty to hide the team section on the About page. Add members whenever you are ready.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'aboutTeamMember',
          title: 'Team member',
          fields: [
            defineField({
              name: 'photo',
              title: 'Photo',
              type: 'image',
              options: { hotspot: true },
            }),
            defineField({
              name: 'name',
              title: 'Full name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'role',
              title: 'Role',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'linkedin',
              title: 'LinkedIn URL',
              type: 'url',
              description: 'e.g. https://www.linkedin.com/in/...',
            }),
          ],
          preview: {
            select: { title: 'name', subtitle: 'role', media: 'photo' },
            prepare({ title, subtitle, media }) {
              return {
                title: title ?? 'Untitled member',
                subtitle: subtitle ?? undefined,
                media,
              }
            },
          },
        }),
      ],
    }),
    defineField({ name: 'statsKicker', title: 'Numbers label', type: 'string', description: 'The figures come from Homepage Settings → Numbers.' }),
    defineField({
      name: 'valuesList',
      title: 'Core values',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'aboutCoreValue',
          title: 'Core value',
          fields: [
            defineField({
              name: 'valueTitle',
              title: 'Title',
              type: 'string',
              description: 'e.g. “Excellence”',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'valueDescription',
              title: 'Description',
              type: 'text',
              rows: 4,
            }),
          ],
          preview: {
            select: { title: 'valueTitle', subtitle: 'valueDescription' },
            prepare({ title, subtitle }) {
              return {
                title: title ?? 'Untitled value',
                subtitle: subtitle ? String(subtitle).slice(0, 80) : undefined,
              }
            },
          },
        }),
      ],
    }),
  ],
})
