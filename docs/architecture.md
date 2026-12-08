# MUI Design System: architecture guide

## 1. What this project is

MUI is a framework-independent design system. The reusable product is a set of standards-based custom elements, not a Drupal theme and not a React component library.

The same component can be used in:

- Drupal Twig and Single Directory Components
- React applications
- Plain HTML sites
- Other frameworks that support custom elements

Components are prefixed with `mui-` provisionally to reduce naming collisions.

## 2. Repository map

```text
.
├── src/
│   ├── components/       Lit Web Components and stories
│   ├── tokens.css        Primitive and semantic design tokens
│   ├── styles.ts          Shared Shadow DOM styles
│   ├── index.ts           Full-library entry point
│   └── demo.ts            Browser demonstration application
├── .storybook/            Storybook configuration
├── docs/                  Integration and roadmap documentation
├── .github/workflows/     Continuous integration
├── index.html             Vite demo shell
├── package.json           Scripts and dependencies
├── vite.config.ts         Build configuration
├── vitest.config.ts       Test configuration
└── tsconfig.json          TypeScript configuration
```

## 3. Token architecture

Tokens live in `src/tokens.css` and are intentionally independent of components.

Primitive tokens describe raw values, such as a blue colour or a spacing unit. Semantic tokens describe purpose, such as `--mui-primary`, `--mui-bg`, and `--mui-text`. Components consume semantic tokens wherever possible.

This gives themes a stable contract:

```css
:root {
  --mui-primary: #1479d1;
  --mui-bg: #ffffff;
  --mui-text: #17202e;
}

:root[data-theme="kitapickup"] {
  --mui-primary: #0f766e;
}
```

Components do not contain client-specific brand values. A theme changes variables at the document root and the same component implementation updates automatically.

Light/dark mode uses `data-mode="dark"` in the same way.

## 4. Why Lit and Shadow DOM

Lit provides a small standards-based layer for rendering and reactive properties. Shadow DOM prevents application CSS from accidentally breaking component internals.

Because global Tailwind classes do not automatically cross the Shadow DOM boundary, internal component styles use Lit CSS and CSS variables. Consumers can customize selected internals through CSS custom properties and exposed CSS parts, for example:

```css
mui-button::part(button) {
  letter-spacing: .02em;
}
```

Slots allow consumers to provide framework-independent content without unsafe HTML rendering:

```html
<mui-card>
  <h2 slot="title">A server-rendered heading</h2>
  <p>Card content.</p>
</mui-card>
```

## 5. Component walkthrough

### `mui-button`

Properties:

- `variant`: `primary`, `secondary`, or `danger`
- `disabled`: boolean

It renders a native `<button>`, so keyboard interaction and form semantics remain available. Its internal button is exposed as `part="button"`.

```html
<mui-button variant="primary">Save changes</mui-button>
<mui-button variant="secondary">Cancel</mui-button>
```

### `mui-card`

The `title` slot provides a structured heading area while the default slot holds body content.

```html
<mui-card>
  <h2 slot="title">Profile</h2>
  <p>Account details.</p>
</mui-card>
```

### `mui-input`

Properties:

- `label`
- `value`
- `placeholder`
- `required`

When its value changes it emits a composed, bubbling `mui-input` event. `composed: true` is important because it allows listeners outside the Shadow DOM to receive the event.

```js
document.querySelector('mui-input').addEventListener('mui-input', (event) => {
  console.log(event.detail.value);
});
```

### `mui-container` and `mui-stack`

These are layout primitives. `mui-container` provides a responsive max-width and horizontal padding. `mui-stack` provides vertical spacing without requiring a framework utility class.

## 6. Entry points and package use

The current full-library entry point is:

```ts
import 'mui-design-system';
```

Individual modules can be imported during development:

```ts
import './components/button';
import './components/card';
```

The next packaging step is publishing `dist/` with declaration files and formal subpath exports for each component and theme.

## 7. Local workflow

```bash
npm install
npm run dev       # Start the Vite demo
npm test          # Run Vitest
npm run build     # Type-check and create the library build
npm run format    # Format files
npm run lint      # Run ESLint when its configuration is added
```

The demo is intentionally small. It proves that components, themes, slots, custom properties, and light/dark mode work together before the full catalogue is implemented.

## 8. Storybook workflow

Storybook is the documentation and review surface. The global toolbar in `.storybook/preview.ts` changes theme and mode for every story.

Stories should document:

1. Component properties and controls.
2. Every visual variant.
3. Keyboard and disabled states.
4. Responsive behaviour.
5. Accessibility expectations.
6. Copyable usage examples.

The current button story is the starting pattern for the remaining components.

## 9. Drupal integration boundary

Drupal owns content, routing, permissions, and server-rendered markup. MUI owns presentation and interaction.

Typical flow:

1. Build or install the MUI package.
2. Add the ESM bundle and tokens CSS to a Drupal `libraries.yml` definition.
3. Attach that library in Twig or an SDC.
4. Pass fields into attributes and slots.
5. Keep important headings, links, navigation, and copy in the HTML source.

Web Components enhance server-rendered HTML; they should not be used as a reason to hide essential content behind JavaScript.

## 10. React integration boundary

React renders the custom elements but does not reimplement them. Import the element registrations once at application startup. Use JSX intrinsic-element declarations or a typed wrapper for strict TypeScript projects.

For custom events, use a ref-based listener if the React version does not map the event name automatically:

```tsx
useEffect(() => {
  const element = inputRef.current;
  const onInput = (event: Event) => {
    const value = (event as CustomEvent<{ value: string }>).detail.value;
  };
  element?.addEventListener('mui-input', onInput);
  return () => element?.removeEventListener('mui-input', onInput);
}, []);
```

## 11. Accessibility expectations

Use native elements first. Every new component should define its keyboard model, focus behaviour, accessible name, error state, and reduced-motion behaviour before implementation.

The target is WCAG 2.2 AA. Automated tests should be supplemented with keyboard testing and browser accessibility checks once the component catalogue grows.

## 12. Recommended next milestones

1. Add complete ESLint, Prettier, and Storybook dependencies.
2. Add the remaining atom components.
3. Add browser accessibility tests and visual regression tests.
4. Add formal npm exports and generated `.d.ts` files.
5. Add working Drupal and React example applications.
6. Add semantic versioning and release automation.
