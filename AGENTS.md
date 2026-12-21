# Repository Guidelines

## Project Structure & Module Organization

This is a static Astro portfolio built with TypeScript, Tailwind CSS, and Bun.

- `src/pages/`: route entry points, including bilingual pages under `src/pages/it/`.
- `src/components/`: reusable Astro components; technical graphics live in `visuals/`.
- `src/layouts/`: shared page and Markdown layouts.
- `src/data/profile.ts`: typed English and Italian portfolio/CV content.
- `src/content/`: Astro content collections for notes and HTB writeups.
- `src/styles/global.css`: global design tokens, responsive rules, and print styles.
- `public/media/`: downloadable documents and optimized static images.
- `dist/`: generated production output; do not edit manually.

## Build, Test, and Development Commands

Use Bun for repository tasks:

```sh
bun run dev          # Start the Astro development server
bunx astro check     # Validate Astro templates, content schemas, and TypeScript
bun run build        # Generate the static production site in dist/
```

`bun run dev` executes `predev`, which recreates `src/content/writeups` as a symlink to `/home/edoardo/Vault/HTB/`. Use `bun run sync-vault` only when intentionally replacing that symlink with a copied snapshot.

## Coding Style & Naming Conventions

Use two-space indentation in Astro, TypeScript, CSS, and configuration files. Prefer double quotes in TypeScript/Astro and descriptive, typed interfaces over unstructured objects. Components use PascalCase (`EvidenceExplorer.astro`); utilities and data modules use lower camel case or concise lowercase names.

Keep localized content in `src/data/profile.ts` rather than duplicating page markup. Use semantic HTML, keyboard-accessible controls, visible focus states, and reduced-motion fallbacks. Preserve the existing CSS variable-based light/dark theme.

## Testing Guidelines

There is currently no unit-test framework or coverage threshold. Every change must pass:

```sh
bunx astro check
bun run build
```

For UI changes, manually verify English/Italian routes, desktop and mobile layouts, both themes, keyboard navigation, and JavaScript-disabled fallbacks. Check `/cv` print output and confirm private writeups are not generated.

## Commit & Pull Request Guidelines

History follows Conventional Commit-style prefixes such as `feat:`, `fix:`, `refactor:`, `style:`, and `chore:`. Keep subjects imperative and scoped to one logical change.

Pull requests should include a concise summary, verification commands, affected routes, and before/after screenshots for visual changes. Call out content-schema, sitemap, print, or accessibility impacts explicitly. Never commit secrets, private HTB drafts, domains, IP addresses, or homelab ports.
