qiankun

Micro Frontend

## 微前端

微前端是 把一个巨石应用 按业务拆分为多个独立的项目。

## qiankun

qiankun 主应用采用 webpack
子应用 可以 webpack 和 vite

## 问题

子应用的 相对路径 基于主应用域名查找 报 404 如何解决

1. 避免直接写相对路径 而是用 import 引入资源文件，这样webpack就能正确处理
   <img src="./logo.png" /> 这样写会报错，webpack 会把 ./logo.png 当成相对路径去查找，qiankun环境下会找不到
   import logo from './logo.png';
   <img :src="logo" /> 这样写就不会报错，webpack 会把 logo.png 打包到 dist 里，并且生成一个 hash 名称的文件，logo 变量就是这个文件的路径，qiankun环境下也能正确找到

2. 字体文件 可以 使用 asset/inline 处理，这样字体文件会被转成 base64 内联到 js 里，减少http请求，同时解决了 qiankun环境下 iconfont.css 里引用的字体文件路径问题
