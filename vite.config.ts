import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(() => {
  const base = process.env["BASE_URL"] ?? (process.env["GITHUB_PAGES"] === "true" ? "/PCA/" : "/");

  return {
    base,
    server: {
      port: 5173,
    },
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [
      tanstackStart({
        prerender: {
          enabled: true,
          crawlLinks: true,
        },
      }),
      viteReact(),
      tailwindcss(),
    ],
  };
});
