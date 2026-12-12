import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { blogPosts } from "./src/data/blogPosts.js";

const blogPostInputs = Object.fromEntries(
  blogPosts.map((post) => [`blog-${post.slug}`, `blog/${post.slug}/index.html`]),
);
export default defineConfig({
  plugins: [
    react(),
    {
      name: "google-tag-manager",
      transformIndexHtml() {
        return [
          {
            tag: "script",
            attrs: {
              async: true,
              src: "https://www.googletagmanager.com/gtm.js?id=GTM-MHMMHHLB",
            },
            injectTo: "head",
          },
          {
            tag: "script",
            children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
            injectTo: "head",
          },
        ];
      },
    },
  ],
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
