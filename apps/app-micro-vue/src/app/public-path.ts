if (
  window.__POWERED_BY_QIANKUN__ &&
  window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__
) {
  // 先是编译时态 再是运行时态
  // 编译时态__webpack_public_path__的值 来源于 webpack.config.js的publicPath配置 一般是 '/'
  // 运行时态 __INJECTED_PUBLIC_PATH_BY_QIANKUN__ 赋值给 __webpack_public_path__  从 '/' 改为 'http://localhost:1234/'
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__ ?? '/';
}
