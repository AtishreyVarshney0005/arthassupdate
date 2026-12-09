import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { blogPosts } from "./src/data/blogPosts.js";

const blogPostInputs = Object.fromEntries(
  blogPosts.map((post) => [`blog-${post.slug}`, `blog/${post.slug}/index.html`]),
);
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        about: "about.html",
        services: "services.html",
        resources: "resources.html",
        contact: "contact.html",
        industries: "industries.html",
        clients: "clients.html",
        blog: "blog.html",
        ...blogPostInputs,
      },
    },
  },
});
