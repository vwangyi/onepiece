## 开始

### 生命周期相关

### 组件通信相关

### 组件相关

### 响应式相关

## vue生命周期

1. vue生命周期是 4个阶段 8个钩子。

2. 创建前后 beforeCrate 和 created
   创建前 可以拿到this。但拿不到this上的数据。
   创建后 可以拿到this上的数据，但拿不到DOM

3. 挂载前后 beforeMount mounted
   挂载前 模版已经编译 但没有挂载，还是拿不到dom
   挂载后 可以拿到dom

4. 更新前后 beforeUpdate updated
   更新前 修改数据，内存中同步修改，页面上dom还没更新
   更新后 内存中数据和 页面上dom数据 一致。

5. 销毁前后 beforeDestroy destroyed
   销毁之前 所有数据和事件都是可用的，一般用于销毁定时器和事件
   销毁之后 所有东西都没了

v2v3区别

1. 选项式钩子改名：为了更好的语义话，销毁和挂载相对应， beforeDestroy 改为 beforeUnmount。destroyed 改为 unmounted
1. 新增 setup钩子： 在beforeCreate之前 新增 setup 而且setup是没有this的
1. 组合式钩子 取消了 创建阶段前后钩子 其他都加了on前缀

## 父子生命周期执行顺序

○ 首先create mount update destroy 4个阶段顺序是不变的 ， 子组件的4个阶段插在 父组件的 beforeMount和mounted之间。

v-if 可以控制 子组件的初始化时机

问题：Vue的父组件和子组件生命周期钩子函数执行顺序?
加载渲染过程：父 beforeCreate -> 父 created -> 父 beforeMount ->子 beforeCreate -> 子 created -> 子
beforeMount -> 子mounted -> 父 mounted
子组件更新过程：父 beforeUpdate -> 子 beforeUpdate ->子 updated -> 父 updated
父组件更新过程：父 beforeUpdate->父 updated
销毁过程：父 beforeDestroy ->子 beforeDestroy ->子 destroyed -> 父 destroyed

## created 和 mounted 区别

## 组件通信

父子
跨代 透传 v-bind=attrs provide/inject
全局 store

v-bind传属性， props接收
v-on传事件，emit调用事件
v-slot传插槽 slot接收
通过模版引用ref + defineExpose 调用子组件方法

attrs 与listeners或者Provide与Inject

## v-bind props

## v-on emit

## slot插槽

## 透传

v-bind="attrs"

v-bind=$attrs
$attrs / $listeners

defineOptions({
inheritAttrs: false // 禁用 Attributes 继承
})

设定 inheritAttrs: false 和使用 v-bind="$attrs" 来实现

v-bind="$attrs"

const attrs = useAttrs()

## v-on 和 emit

## 插槽

给 slot标签传 v-bind 则是 在 template上 #名字="scoped接收"

- 插槽 传 `<template #default="scopted"> 接收 <slot> 和 $slot`
  接收插槽
  <slot name="default" :xx1="xx">默认内容</slot>
  $slots

传递插槽
<template #['default']="scoped"></template>

// 通过 插槽 给子组件传 一段dom结构 传递插槽 本质就是传递一个回调函数
<my-div>
<template v-slot:default="scope">我是dom结构,我收到的参数{{scope}}</template>
<template v-slot:hello="scope">我是dom结构,我收到的参数{{scope}}</template>
</my-div>
// 子组件用 <slot name="default" :params="p"></slot> 接收

## 依赖注入 provide inject

## ==================

## ======================================================

## KeepAlive组件

## Teleport组件

Teleport：把 DOM 渲染到组件树之外（弹窗、Toast）

## Suspense组件

Suspense：异步组件加载的占位与错误处理

## 异步组件

## component动态组件

## 函数式组件

## 高阶组件

## 容器组件 展示组件

## 命名空间组件

## ======================================================

## v-model指令

## ======================================================

## watch 和 computed 区别

## watch 和 watchEffect 区别

## ref 和 reactive 区别

## toRef / toRefs

## nextTick

## 数据双向绑定

## 响应式系统

## 模版编译原理

## 运行时 编译时

## 虚拟DOM

## diff算法

## 单向数据流

## v-if/v-show

## key属性

## 模版引用ref useTemplateRef

## 组件实例对象

this 和 getCurrentIntance

## 组合式函数

## 路由

## store / vuex 和 pinia 区别

## 自定义指令生命周期

created / beforeMount / mounted / beforeUpdate / updated / beforeUnmount / unmounted

指令钩子参数 el / binding / vnode

和组合式函数的分工

## 错误处理

errorCaptured 钩子

app.config.errorHandler

onErrorCaptured 是 用于捕获后代组件错误。比如捕获错误后切换显示降级 UI。

异步组件错误、Suspense 错误

## 性能优化体系

v-once、v-memo

shallowRef / shallowReactive

虚拟列表

defineAsyncComponent 的 loading / error / delay

组件懒加载、路由懒加载

## SSR / Nuxt 相关

renderToString、同构渲染

服务端响应式与客户端 hydration

onServerPrefetch

## 测试

@vue/test-utils

组件测试、组合式函数测试

## Vue 3.4+ / 3.5 新特性

defineModel 稳定

useTemplateRef（你列了）

useId

响应式系统重构（3.4）

onWatcherCleanup（3.5）

useTemplateRef 替代字符串 ref

## 渲染管线全链路

（compile → render → patch）
compile → render → patch → mount → update → unmount

首次挂载 vs 更新 vs 卸载的完整路径

render 函数返回 VNode，patch 对比新旧 VNode

## Scheduler 调度器（异步批量更新的实现）

## EffectScope（组合式函数的生命周期）

effectScope：组合式函数里手动管理 effect 生命周期.
EffectScope（作用域）
effectScope()、onScopeDispose

组合式函数里创建响应式 effect 时的生命周期管理

为什么 watch / computed 在组件外调用需要手动 scope

## 异步批量更新

. Scheduler 调度器
queueJob / queuePostFlushCb

组件更新队列与 nextTick 的关系

flushPreFlushCbs / flushPostFlushCbs

这是“异步批量更新”的实现载体，建议单独列。

## MVVM

## Vue设计理念
