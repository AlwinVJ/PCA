import fs from "node:fs";
import path from "node:path";

const clientDir = path.resolve("dist/client");

if (fs.existsSync(clientDir)) {
  // 1. Create .nojekyll so GitHub Pages doesn't ignore folders
  fs.writeFileSync(path.join(clientDir, ".nojekyll"), "");

  // 2. Create 404.html from index.html for client-side SPA fallback
  const indexPath = path.join(clientDir, "index.html");
  if (fs.existsSync(indexPath)) {
    fs.copyFileSync(indexPath, path.join(clientDir, "404.html"));
    console.log("Successfully generated .nojekyll and 404.html in dist/client");
  } else {
    console.warn("Warning: dist/client/index.html was not found.");
  }
} else {
  console.error("Error: dist/client directory does not exist.");
  process.exit(1);
}
