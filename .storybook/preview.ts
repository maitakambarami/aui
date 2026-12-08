import '../src/tokens.css';
import '../src/index';
export const globalTypes = { theme: { description: 'Brand theme', toolbar: { title: 'Theme', icon: 'paintbrush', items: ['default', 'whiskers', 'allcraft', 'kitapickup'] } }, mode: { description: 'Colour mode', toolbar: { title: 'Mode', icon: 'sun', items: ['light', 'dark'] } } };
export const decorators = [(story: () => unknown, context: { globals: { theme: string; mode: string } }) => { document.documentElement.dataset.theme = context.globals.theme === 'default' ? '' : context.globals.theme; document.documentElement.dataset.mode = context.globals.mode; return story(); }];
