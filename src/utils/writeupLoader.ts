import { readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { glob, type Loader } from "astro/loaders";
import { parseFrontmatter } from "astro/markdown";
import { parseMarkdownToNodes } from "./markdown";

const writeupsDir = "./src/content/writeups";

async function embeddedImages(filePath: string, name: string, imageRoot: string) {
  const { content } = parseFrontmatter(await readFile(filePath, "utf8"));
  const nodes = await parseMarkdownToNodes(content);
  const filenames = new Set<string>(
    nodes.filter((node) => node.type === "obsidian-image").map((node) => node.filename),
  );
  const images: Record<string, string> = Object.create(null);
  if (!filenames.size) return images;

  if (!name || name === "." || name === ".." || path.basename(name) !== name) {
    throw new Error("Writeup image directories must be named after a single writeup.");
  }
  const allowedDir = path.join(await realpath(imageRoot), name);
  for (const filename of filenames) {
    const source = path.join(imageRoot, name, filename);
    if (!/\.(avif|gif|jpe?g|png|webp)$/i.test(filename)
      || !(await realpath(source)).startsWith(allowedDir + path.sep)) {
      throw new Error(`Invalid image reference in ${name}: ${filename}`);
    }
    images[filename] = "./" + path.relative(path.dirname(filePath), source);
  }
  return images;
}

export function writeupLoader(): Loader {
  const files = glob({ base: writeupsDir, pattern: "**/*.{md,mdx}" });
  return {
    name: "writeups-with-public-images",
    async load(context) {
      const imageRoot = fileURLToPath(new URL(writeupsDir + "/imgs/", context.config.root));
      await files.load({
        ...context,
        // Entries cached by the original glob loader may still contain private asset imports.
        generateDigest: (value) => "public-embeds:" + context.generateDigest(value),
        store: {
          ...context.store,
          set(entry) {
            if (entry.data.private) {
              // Keep metadata for filtering, without registering Markdown or MDX asset imports.
              const { id, data, filePath, digest } = entry;
              return context.store.set({ id, data, filePath, digest });
            }
            return context.store.set(entry);
          },
        },
        async parseData(entry) {
          // Only public embeds enter Astro's image pipeline and production bundle.
          const images = entry.filePath && typeof entry.data.name === "string" && !entry.data.private
            ? await embeddedImages(entry.filePath, entry.data.name, imageRoot)
            : {};
          return context.parseData({ ...entry, data: { ...entry.data, images } });
        },
      });
    },
  };
}
