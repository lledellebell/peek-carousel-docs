import {fileURLToPath} from 'node:url';

// Keep build tracing inside this application, including in a larger checkout.
export default {
  output: 'export',
  outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)),
  reactStrictMode: true,
};
