import { defineField, defineType } from "sanity";

export const resume = defineType({
  name: "resume",
  title: "Resume Section",
  type: "document",
  fields: [
    defineField({
      name: "type",
      title: "Section Type",
      type: "string",
      options: {
        list: [
          { title: "Experience", value: "experience" },
          { title: "Education", value: "education" },
          { title: "Skills Summary", value: "skills" },
          { title: "Certifications", value: "certifications" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Section Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "items",
      title: "Items List",
      type: "array",
      of: [
        {
          type: "object",
          name: "resumeItem",
          title: "Resume Item",
          fields: [
            { name: "title", type: "string", title: "Title (Role/Degree)" },
            { name: "subtitle", type: "string", title: "Subtitle (Company/School)" },
            { name: "period", type: "string", title: "Period (Dates)" },
            { name: "description", type: "text", title: "Short Description" },
            {
              name: "details",
              type: "array",
              title: "Details (Bullet Points)",
              of: [{ type: "string" }],
            },
          ],
        },
      ],
    }),
  ],
});
