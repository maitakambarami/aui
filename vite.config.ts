import { defineConfig } from 'vite'; export default defineConfig({server:{port:5173},build:{lib:{entry:'src/index.ts',formats:['es'],fileName:'aui-design-system'}}});
