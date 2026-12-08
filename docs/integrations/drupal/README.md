# Drupal 11 integration

Build the package, add `dist/mui-design-system.js` and the compiled tokens to a Drupal library, and attach that library in Twig or a Single Directory Component. Use slots for editorial fields: `<mui-card><h2 slot="title">{{ label }}</h2>{{ body }}</mui-card>`. Keep the actual heading/link content in the HTML source for progressive enhancement. See the root README for the integration boundary and SEO notes.
