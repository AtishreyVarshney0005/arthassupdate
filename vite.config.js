import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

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
      },
    },
  },
});
