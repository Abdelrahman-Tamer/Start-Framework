
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://abdelrahman-tamer.github.io/Start-Framework/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/Start-Framework/home",
    "route": "/Start-Framework"
  },
  {
    "renderMode": 2,
    "route": "/Start-Framework/home"
  },
  {
    "renderMode": 2,
    "route": "/Start-Framework/about"
  },
  {
    "renderMode": 2,
    "route": "/Start-Framework/portfolio"
  },
  {
    "renderMode": 2,
    "route": "/Start-Framework/contact"
  },
  {
    "renderMode": 2,
    "redirectTo": "/Start-Framework/home",
    "route": "/Start-Framework/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5404, hash: '8d49b56d58a4d9912ac74f7820f74b653ae531dcb4dee54b35dec61359f23645', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1046, hash: 'a992cc30f839e94d1a72932b361c0aa46aba476948f024393c2334c6b1db32ee', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'portfolio/index.html': {size: 25507, hash: '0fde4bf607a31b0d427a3c792a41cc00c20e1f40fcb3f0d9246354b03a929c37', text: () => import('./assets-chunks/portfolio_index_html.mjs').then(m => m.default)},
    'home/index.html': {size: 20875, hash: '93866e4b7639d7d6bed288d8cdbdccc48bb0aeda080db5eaca3b27ed80f52e25', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 29658, hash: '828812ed8978ab3d825e7a36bb2b5e530099d7226bfa4a34ba076f0ee610207a', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 21239, hash: 'a4b69c717cd42caeb5748b26b433e447d866338a29e7fc3c5e33551accb5a666', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'styles-EW64SL7M.css': {size: 305028, hash: 'gq1+lgz52NQ', text: () => import('./assets-chunks/styles-EW64SL7M_css.mjs').then(m => m.default)}
  },
};
