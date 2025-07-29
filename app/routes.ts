import { type RouteConfig, index } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  {
    path: "create",
    file: "routes/create.tsx",
  },
  {
    path: "templates",
    file: "routes/templates.tsx",
  },
  {
    path: "blog",
    file: "routes/blog.tsx",
  },
  {
    path: "faq",
    file: "routes/faq.tsx",
  },
  {
    path: "privacy",
    file: "routes/privacy.tsx",
  },
  {
    path: "contact",
    file: "routes/contact.tsx",
  },
] satisfies RouteConfig;
