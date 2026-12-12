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
      transformIndexHtml(html) {
        const fontStylesheet = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap";
        const blockingFontLink = `<link href="${fontStylesheet}" rel="stylesheet" />`;
        const asyncFontLink = `<link rel="preload" as="style" href="${fontStylesheet}" onload="this.onload=null;this.rel='stylesheet'" />\n    <noscript><link href="${fontStylesheet}" rel="stylesheet" /></noscript>`;
        return {
          html: html.replace(blockingFontLink, asyncFontLink),
          tags: [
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
          ],
        };
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        "about/index": "about/index.html",
        "services/index": "services/index.html",
        "resources/index": "resources/index.html",
        "contact/index": "contact/index.html",
        "industries/index": "industries/index.html",
        "clients/index": "clients/index.html",
        "blog/index": "blog/index.html",
        ...blogPostInputs,
      },
    },
  },
});
