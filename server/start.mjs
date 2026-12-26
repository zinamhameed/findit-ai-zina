/* Backend service (Railway or local): the same api handler that also runs as a Neon Function.
   Needs DATABASE_URL, NEON_AUTH_BASE_URL, NEON_AUTH_JWKS_URL and ALLOWED_ORIGINS. */
import { createApiServer } from './http.mjs';

for (const name of ['DATABASE_URL', 'NEON_AUTH_BASE_URL', 'NEON_AUTH_JWKS_URL']) {
  if (!process.env[name]) { console.error(name + ' is missing (see server/README.md)'); process.exit(1); }
}
const { default: api } = await import('./api/index.mjs');
const port = process.env.PORT || 3001;
createApiServer(api.fetch).listen(port, () => console.log('backend is up on ' + port));
