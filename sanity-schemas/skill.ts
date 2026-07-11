import { defineField, defineType } from "sanity";

export const skill = defineType({
  name: "skill",
  title: "Skills Management",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Skill Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Programming", value: "programming" },
          { title: "AI & ML", value: "ai-ml" },
          { title: "LLM Providers", value: "llm-providers" },
          { title: "Backend", value: "backend" },
          { title: "Databases", value: "databases" },
          { title: "Cloud & DevOps", value: "cloud-devops" },
          { title: "Frontend", value: "frontend" },
          { title: "Tools", value: "tools" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      validation: (Rule) => Rule.required(),
    }),
  ],
});
