import { startStaticServer } from './static-server.mjs';

const port = Number(process.argv[2] || 4321);
await startStaticServer({ port });
console.log(`Static dist server listening on http://127.0.0.1:${port}`);
