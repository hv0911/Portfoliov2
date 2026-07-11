import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Case Studies & Lab Projects",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Project Category",
      type: "string",
      options: {
        list: [
          { title: "Featured Case Study", value: "featured" },
          { title: "AI Laboratory Experiment", value: "lab" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "overview",
      title: "Brief Overview",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "problem",
      title: "Problem Statement",
      type: "text",
    }),
    defineField({
      name: "architectureImage",
      title: "Architecture Diagram",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "responsibilities",
      title: "Key Responsibilities",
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
      name: "challenges",
      title: "Engineering Challenges",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "decisions",
      title: "Technical Decisions & Rationale",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "lessonsLearned",
      title: "Lessons Learned",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "liveUrl",
      title: "Live Action URL (Demo Link)",
      type: "string",
    }),
    defineField({
      name: "githubUrl",
      title: "Source Code Href",
      type: "string",
    }),
    defineField({
      name: "comingSoon",
      title: "Is Coming Soon",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      validation: (Rule) => Rule.required(),
    }),
  ],
});
