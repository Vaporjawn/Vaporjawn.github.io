import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeHighlight],
        // `enforce: 'pre'` puts this plugin ahead of Vite's core `?raw` query
        // handling, so without this exclude it unconditionally compiles every
        // .md/.mdx file under content/blog/ into an MDX component — including the
        // ones imported as raw text via `import.meta.glob(..., { query: '?raw' })`
        // in utils/blogLoader.ts. (A `/\?raw/` RegExp exclude does NOT work here —
        // verified empirically: the filter this plugin applies doesn't see the
        // query string, so it still matched and silently fed the *already
        // ?raw-transformed* `export default "..."` JS source back through the MDX
        // compiler as if it were markdown, producing a nonsense component instead
        // of erroring — hence matching by path instead, which is unambiguous since
        // content/blog/ is never consumed as compiled MDX anywhere in this repo.)
        exclude: ["**/content/blog/**"],
      }),
    },
    react(),
  ],
  // Use root path for custom domain (vaporjawn.dev)
  base: "/",
  build: {
    outDir: "dist",
    sourcemap: true,
    rollupOptions: {
      output: {
        // Vite 8 (Rolldown) only accepts manualChunks as a function.
        manualChunks: (id: string) => {
          if (!id.includes("node_modules")) return undefined;
          const inPackage = (names: string[]) =>
            names.some((name) => id.includes(`/node_modules/${name}/`));
          // Core React runtime — changes rarely, long cache life
          if (
            inPackage([
              "react",
              "react-dom",
              "react-router",
              "react-router-dom",
              "scheduler",
            ])
          )
            return "react-vendor";
          // MUI component library — large but stable
          if (inPackage(["@mui/material", "@mui/icons-material"]))
            return "mui-vendor";
          // Animation library
          if (inPackage(["framer-motion"])) return "animation-vendor";
          // Charting library — used only by admin + activity pages
          if (inPackage(["recharts"])) return "charts-vendor";
          // Firebase SDK — used only by admin, analytics, blog services
          if (
            inPackage(["firebase"]) ||
            id.includes("/node_modules/@firebase/")
          )
            return "firebase-vendor";
          return undefined;
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    port: 4173,
  },
});
