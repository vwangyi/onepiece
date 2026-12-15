## 微前端

微前端是 把一个巨石应用 按业务拆分为多个独立的项目。

微前端是 把一个单体架构巨石应用 按业务拆分为多个独立的子项目。独立开发、独立部署、独立运行。每个子应用可以使用不同的技术栈，甚至不同的框架。

## 微前端 + 自定义脚手架

## 微前端 / monorepo

微前端和monorepo的区别
微前端是 把一个巨石应用 按业务拆分为多个独立的项目。
monorepo 是 把多个独立的项目 放在一个仓库里管理。

## 微前端实现方案

1. 链接跳转 （给人感觉不像一个系统 而是多个站点）
2. iframe （给人感觉不像一个系统 而是多个站点）
3. JS 沙箱 （给人感觉像一个系统 但有些问题）

- 直接链接跳转
- iframe
- JavaScript 运行时接入 （js动态挂载）

## iframe

iframe是什么
优点是什么 缺点是什么
JavaS

## 微前端加载关键链路

1. 点击按钮 或 输入 url
2. 主应用 匹配路由 显示对应子应用
3. 主应用 通过 manifest 找到子应用入口 entry 和 默认路由 defaultPath
4. 主应用动态加载子应用的 micro-entry
5. 主应用调用 子应用的mount
6. 子应用把自己的页面渲染到主应用容器里
7. 子应用内部路由变化后，通过 hostApi 回告主应用
8. 主应用更新地址栏，并记住这个子应用上次停留的位置

## qiankun

qiankun 主应用采用 webpack
子应用 可以 webpack 和 vite

## single spa 是什么

## JS沙箱是什么

js 隔离全局变量

## 样式隔离

给子应用加 作用域

## 资源预加载

## 应用通信

##

乾坤不兼容vite是 因为乾坤的 沙箱和html entry 模块加载机制 都是传统js旧版js iife 设计的 而 vite是新版的esm模块

1. 拿到 子应用的 index.html 解析出 script标签 通过fetch拿到js 再通过 eval(new Function()) 包裹在沙箱函数中执行。
   vite是 通过 script 的 type=model 直接拿到脚本，直接esm模块加载js，大量的import依赖链，还有hmr

   webpack 打包后 没有 import export
   vite打包后 有import export

2. 乾坤的沙箱会掐断vite的HMR， hmr会依赖window上的全局对象 乾坤的沙箱会开启js沙箱 隔离全局变量，导致 乾坤和vite不兼容。

3. 乾坤的样式隔离 对vite的 css注入有影响：
   1. 严格模式 shadow dom vite动态插入的style 可能不在shadow dom内容导致样式丢失
   2. 作用域改写：HMR 会创建新的style替换旧的 qiankun可能处理css的时候做了额外包装

4. publicPath资源路径问题。 vite没有 **webpack_public_path** 变量 vite是通过 import.meta.url 实现的

5. 生命周期钩子函数 不方便引用 。webpack是通过umd挂载到window上。但vite是直接跑esm

总结 乾坤里面用vite 非常不推荐 非常不好用

## html entry

html entry是注册自子应用的网址都是返回index.html

## 问题

子应用的 相对路径 基于主应用域名查找 报 404 如何解决

1. 避免直接写相对路径 而是用 import 引入资源文件，这样webpack就能正确处理
   <img src="./logo.png" /> 这样写会报错，webpack 会把 ./logo.png 当成相对路径去查找，qiankun环境下会找不到
   import logo from './logo.png';
   <img :src="logo" /> 这样写就不会报错，webpack 会把 logo.png 打包到 dist 里，并且生成一个 hash 名称的文件，logo 变量就是这个文件的路径，qiankun环境下也能正确找到

2. 字体文件 可以 使用 asset/inline 处理，这样字体文件会被转成 base64 内联到 js 里，减少http请求，同时解决了 qiankun环境下 iconfont.css 里引用的字体文件路径问题

## 路由管理

1. 谁控制路由？ 主应用 子应用 vue-router-history vue-router-hash react-router-hash react-router-history

vue-router
{
back: null,
current: '/order/list'
}
react-router
{
usr: null,
key: 'xxx'
}

独自运行没有问题，但嵌入到qiankun中 共享同一个history 同一个浏览器api，就有问题。

乾坤只是处理了 当前url激活哪个子应用 而没有处理 谁 用 history 谁维护history state
其实就是 不同的router造成的 vue-router react-router

方案1:

子应用通知主应用 换路由地址
子应用使用 momery router + 主应用统一导航

方案2
统一使用 history router + base/basename

方案3
统一使用 hash router

方案4
子应用完全自治 主应用只处理入口 类似 ifreame

方案5
统一的微前端路由：不让每个应用直接操作浏览器的路由，而是在主应用和子应用之间放一个统一的路由，有点类似于方案一

--
注意 这这两种做法并不是在纠结 hash、history，memory, 而是在分配路由主权
要么统一由主应用掌管浏览器的URL和路由状态，走统一的导航，

要么就按照URL命名空间，把控制权给各个子应用，比如加一个路由前缀

当然也可以使用统一 hash router，但是这样的话要做的事情特别多，还不如统一为history router。
唯一好处就是针对一些老应用，它用的已经是hash router, 不去改动它，那么就可以统一为哈希router

## 路由保持和keep alive

1. 路由保持是 进入a子应用 默认路由为。a/b/c/1 离开时路由为 a/b/c/2, 切换到 b子应用 再切到a子应用为 离开时路由
   这是业务要求 所以qiankun不做 需要我们做

2. keepalive

## 全局通信

方案1: quankun选择 - 全局通信

1. 主应用 创建一份全局状态
2. 子应用 订阅状态变化
3. 主应用或子应用 修改状态
4. 所有订阅者都可以收到状态
