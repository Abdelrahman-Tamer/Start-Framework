
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/Start-Framework/',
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
    'index.csr.html': {size: 5369, hash: 'e5119d0dd02e93a331ea9fb6a5fa6fee02efdeeab4b15372f65bdb01efe549ec', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1011, hash: '85dff0b5882d0a0c4a8634786af1c9763ef3ad671136274939602bf52ea6e9e2', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'home/index.html': {size: 20700, hash: '7ebf2aa11a83c5d62d2274ebff0411001eed67019527ecde6692ed21d206ff48', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 21064, hash: '0724832b5fb26856356e464b84c4d1e906e34186436be92c8c315361d83ce25a', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'portfolio/index.html': {size: 25332, hash: 'ee29a17dfe9035510e5ad545895189b06107ea8abe961b51f821836f9fa65ab0', text: () => import('./assets-chunks/portfolio_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 29483, hash: '4456344aa0167224fb5a146f7200ba5cb8807f1a18a8722b1270a34ab1c199a2', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'styles-EW64SL7M.css': {size: 305028, hash: 'gq1+lgz52NQ', text: () => import('./assets-chunks/styles-EW64SL7M_css.mjs').then(m => m.default)}
  },
};
