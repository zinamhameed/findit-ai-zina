/* FindIt AI — where the app's backend lives. Both URLs are public (no keys or passwords here).
   authUrl: Neon Auth (Managed Better Auth) for the findit-ai-zina Neon project.
   apiUrl:  the `api` Neon Function (server/api), which runs store.js on the server.
   After a new Neon project or branch: `neon neon-auth status` and `neon functions get api`. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.FindIt = root.FindIt || {};
  root.FindIt.config = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  return {
    authUrl: 'https://ep-twilight-glade-bh23vxva.neonauth.c-10.eu-central-1.aws.neon.tech/neondb/auth',
    apiUrl: 'https://br-blue-mountain-bhbnekn5-api.compute.c-10.eu-central-1.aws.neon.tech/'
  };
});
