
export default {
  basePath: 'https://abdelrahman-tamer.github.io/Start-Framework',
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
};
