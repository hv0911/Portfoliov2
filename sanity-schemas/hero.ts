import { defineField, defineType } from "sanity";

export const hero = defineType({
  name: "hero",
  title: "Hero Section",
  type: "document",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ctaPrimaryLabel",
      title: "CTA Primary Label",
      type: "string",
    }),
    defineField({
      name: "ctaPrimaryHref",
      title: "CTA Primary Href",
      type: "string",
    }),
    defineField({
      name: "ctaSecondaryLabel",
      title: "CTA Secondary Label",
      type: "string",
    }),
    defineField({
      name: "ctaSecondaryHref",
      title: "CTA Secondary Href",
      type: "string",
    }),
    defineField({
      name: "roles",
      title: "Roles (Typewriter)",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required(),
    }),
  ],
});
