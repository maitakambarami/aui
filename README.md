# AUI Design System

Framework-independent Lit + TypeScript MVP using the provisional `aui-` prefix. It includes token layers, Shadow DOM components, slots, CSS parts, composed custom events, four demo themes, light/dark mode, a Vite demo, Vitest, and GitHub Actions.

Run `npm install`, `npm run dev`, `npm test`, or `npm run build`. The detailed walkthrough is in [docs/architecture.md](docs/architecture.md).

Drupal: add the built ESM and token CSS to `libraries.yml`, attach it in Twig/SDC, and use custom elements with slots. Keep meaningful headings, links, navigation, and copy server-rendered for no-JS resilience and SEO. React: import the custom element modules once, then use JSX intrinsic typings or a thin wrapper; listen for composed events with a ref when needed. Core implementations are never duplicated.

Roadmap: Storybook docs and visual regression, remaining atoms/molecules/organisms/layouts, browser accessibility tests, package publishing with declarations and subpath exports, React example, Drupal example module, and CI linting. Planned components are documented in the original brief and can be added without changing the token/component architecture.
