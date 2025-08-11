
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: './',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/home",
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/home"
  },
  {
    "renderMode": 2,
    "route": "/about"
  },
  {
    "renderMode": 2,
    "route": "/portfolio"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "redirectTo": "/home",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5354, hash: '11e71277b5365c0c0906759a7ede79d2daa974228f6a53419f5540b977a616ee', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 996, hash: '50e5eeea24c99b5d0a94da5068e7ff1b91434343b3ede3829ab93093b5291536', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'portfolio/index.html': {size: 25257, hash: '2c407153b8a916d5f1b53b0f2bc134e216b87c861bc7d27cf56c6cdba4595777', text: () => import('./assets-chunks/portfolio_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 20989, hash: '62968d142ab5078f90ce668fd81489b86d5d8b30c2e1017593852a5a04aaba82', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'home/index.html': {size: 20625, hash: '472c281d84ce498df5c7edf74acc0dab73e61ac150c97cf0d5b382cf3196ef14', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 29408, hash: '0eaec7db91a3816dd960768125632c20490a25e8731cbbd267ba0f6aab0d6a77', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'styles-EW64SL7M.css': {size: 305028, hash: 'gq1+lgz52NQ', text: () => import('./assets-chunks/styles-EW64SL7M_css.mjs').then(m => m.default)}
  },
};
