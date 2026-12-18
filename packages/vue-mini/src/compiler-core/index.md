vue 采用 声明式 而不是命令式

采用 虚拟dom

虚拟dom就是用js对象来描述dom。

运行时态 编译时态

模版编译原理 把template编译为 虚拟dom ，
虚拟dom 转为 真实dom

源码4大核心：
响应式系统 reactivity
运行时 runtime-core runtime-dom runtime-test
编译时 compiler-core compiler-dom compiler-sfc compiler-ssr
服务端渲染 server-renderer

vue的设计理念是什么

响应式系统是 视图和数据的关联。

数据 和 函数的关联

函数 和 函数运行中用到的数据 的关联。

函数和数据的关联

数据 和 依赖数据的函数的关联

v2用 defineProperty v3 用proxy 对数据进行监听
数据找到函数 通过《依赖收集 派发更新》

纯函数 和 副作用函数

纯函数是
1 确定性：相同的输入 永远返回 相同的输出
2 无副作用：函数执行不会影响外部 也不依赖外部状态
副作用函数（非纯函数）不是纯函数一定是副作用函数

操作 Proxy
操作 Object.defineProperty

ecma文档 [[Get]] [[Set]] 原生对象 益智对象

总结：响应式是 函数和数据的关联。v2用 defineProperty实现 v3用proxy实现。
依赖收集 派发更新
手写代码 mini版
