import { defineField, defineType } from "sanity";

export const experience = defineType({
  name: "experience",
  title: "Experience Section",
  type: "document",
  fields: [
    defineField({
      name: "role",
      title: "Role / Position",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "company",
      title: "Company",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "companyDescription",
      title: "Company Description",
      type: "string",
    }),
    defineField({
      name: "period",
      title: "Period (e.g. 2023 - Present)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description Summary",
      type: "text",
    }),
    defineField({
      name: "achievements",
      title: "Achievements / Bullet Points",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "techStack",
      title: "Technologies Used",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      validation: (Rule) => Rule.required(),
    }),
  ],
});
