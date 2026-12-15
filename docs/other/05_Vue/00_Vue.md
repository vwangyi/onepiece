# 想象写vue文件哪些是重点


## 组合式 选项式 

## style样式穿透
样式穿透 在 `scoped` 样式中能够修改**子组件内部**或**第三方组件**的样式。
由于 `scoped` 会给当前组件的元素添加一个唯一属性（如 `data-v-xxx`），导致普通的选择器无法作用到子组件的根节点以外的元素。 
推荐统一使用 `::v-deep` (Vue 2) 或 `:deep()` (Vue 3)。
parent :deep(.xxx) {}
parent ::v-deep .xxx {}
## 封装思想


封装给谁用 
1 自己用：不用那么严格 比如不用判断空 因为自己调用不会传空
2 团队成员用
3 公司所有人用
4 开源给社区用：必须上ts

## MVVM
MVVM是把视图和业务逻辑相分离的架构模式。
model层负责管理数据和业务逻辑。和UI完全解耦。vue中的store 
view层负责渲染数据和用户交互。vue中的template
viewmodel负责管理UI相关的数据和业务逻辑，是vue中的setup 

## MVC


## readonly
## 组件通信
 组件通信： 父子 跨代 

## 依赖注入 provide/inject
provide 是提供依赖， inject 是注入并接收依赖。
provide  是提供依赖， inject  是注入并接收依赖。
 应用场景 可以封装 隔代的父子组件 
```js
provide(/* key */ 'message', /* value */ 'hello!')  
const message = inject(locationSymbol, '这是默认值')// 第二个参数是默认值
// 第三个参数传true 表示 默认值是 第二个函数的返回值 而不是函数本身
const message = inject(locationSymbol, () => new ExpensiveClass(), true); 
```
 
 

## 单向数据流  
单向数据流: 父组件 传递 props数据  子组件自动更新视图
- https://cn.vuejs.org/guide/components/props.html#one-way-data-flow
- vue是遵循单向数据流的 
- 当给 一个组件 传递一个 列表数组  组件内部是没资格修改数据的 只能告诉外面 用户点击了某一项 
- 外面函数 收到点击的项 然后修改这个列表数组 然后组件内部根据最新的列表数组进行渲染 得到效果是 点击项已经是选中状态
单向数据流 
双向数据绑定
单向数据流：数据只能父→子，修改必须子→父（通过事件）
双向数据绑定：（如 `v-model`）：本质上是单向数据流 + 事件监听的语法糖，并不是真正打破了单向数据流

## diff算法 
## 虚拟dom 
import { h, createVNode } from 'vue'
h函数用来创建虚拟DOM
createVNode

## 模板编译原理


## 常用的模版指令
v-model v-bind v-on 

## v-bind指令 和 props
props 可以 监听、计算属性 temlate模版 中 直接响应 
- v-bind和props ： props用 计算属性 监听 template中 可以自动响应  $attrs 
1.  接收的props数据  在 computed watch template中 可以正确的响应式
2. v-bind 批量传递
 赋值一个相同的值 不算是改变props
 v-bind: 可以简写为一个 : 
 v-on: 可以简写为 一个 @ 
v-bind的修饰符 
动态参数
<a :[key]="url"> ... </a>
<my-div :haha.prop="xxx" />
<my-div :haha.sync="xxx" /> 




## v-if/v-else


## v-on指令 和 emit

1. v-on: 简写为 @ 

2. defineEmits()必须放在 script setup 的顶级作用域下。

3. @click.native 绑定原生click事件

4. 批量绑定事件 v-on="对象" 

5. 事件参数， 事件不加小括号 默认收到事件对象e。 加了小括号由小括号里面的参数决定。 $event是xx

6. v-on同样支持 动态事件名 

```js
const emit = defineEmits(['inFocus', 'submit']) // JS中需要显式接收一下事件 

emit('submit', '参数1') // js中使用 emit() template中使用 $emit()

<div @click="$emit('触发的事件名', '参数1')"></div>
```

## v-for指令

v-for指令用来 渲染 循环列表 可遍历数组/对象/字符串/数字

```js 
<div v-for="item in arr"> 
```

 
## v-if指令 v-show指令

v-if指令 
v-show指令

v-if和v-show有什么区别
 

- v-on和emit  js调用 const emit = defineEmits([]);  template中调用 $emit('事件名', '传参')

## v-model
- 大表单双向绑定 为什么卡顿

- v-model:  v-model是语法糖 本质是 props + @input ， 表单元素双向绑定的基本语法
 v-model自定义修饰符 怎么写
vue3的v-model 支持多绑定 底层改了什么： v2和v3都支持多绑定

表单复杂场景：防抖 校验 格式化 怎么和双向绑定结合
- 性能：频繁修改数据触发多次更新 怎么优化
- 
- 为什么不要在 v-for 里直接用 v-model
- 双向绑定与虚拟dom diff算法的关系

 v-model在自定义组件上默认绑定的是什么？ v2 defineModel 和 v3 

## v-slot 和 slot  插槽
给 slot标签传 v-bind 则是 在 template上 #名字="scoped接收"
- 插槽 传 `<template #default="scopted"> 接收 <slot> 和 $slot`
接收插槽
<slot name="default" :xx1="xx">默认内容</slot>
$slots

传递插槽
<template #['default']="scoped"></template>

## 模板引用ref 
useTemplateRef 和 ref 和 defineExpose  vm.expose = {};
- https://cn.vuejs.org/guide/essentials/template-refs.html#template-refs

- useTemplateRef v3.5
- ref 



```vue
<script setup lang="ts">
import { getCurrentInstance } from 'vue';

const vm = getCurrentInstance() || { exposed: null };
const props = defineProps({
    list: {
        type: Array,
        default: () => []
    }
})
// defineExpose({
//     getList: () => props.list
// })
vm.exposed = {
    getList: () => props.list
}
</script>
<template>
    <div>{{ JSON.stringify(props.list) }}</div>
</template>
```

## vue生命周期钩子
生命周期钩子 父子钩子 执行顺序  onMounted执行 表示所有子组件的onMouted都已经执行  可以多个onMounted 按顺序执行

```js
import { onUpdated } from 'vue'
onMounted(() => {
  console.log('onMounted1 ')
  onUpdated(() => console.log('123'))
})
onMounted(() => {
  console.log('onMounted2 ')
  onUpdated(() => console.log('123')) // onMounted执行后 追加onUpdated
})

// 打印顺序 onMounted1 onMounted2
```

-  Vue生命周期
  -  是什么
    -  Vue的生命周期有 4个阶段 8个钩子
    -  创建阶段
      -  创建之前 beforeCreate 可以拿到this 但拿不到this上的数据
      -  创建之后 created 可以this上的数据 不能拿到 dom，一般用于发请求
    -  挂载阶段
      -  挂载之前 模版已经编译 但没有挂载，还是拿不到dom
      -  挂载之后 可以拿到dom
    -  更新阶段
      -  更新之前，修改数据时候，内存中是同步修改的，但页面上的dom还没更新
        -  更新的是DOM
      -  更新之后，内存中的数据和页面上DOM的数据是一致的
    -  销毁阶段
      -  销毁之前，所有数据和事件 实例和子实例 都是可用的 ，一般用于销毁定时器 和 事件
      -  销毁之后，所有东西都没了
    -  和v3的区别
      -  新增 setup钩子
        -  在beforeCreate之前 新增 setup 而且setup是没有this的
      -  销毁阶段改名
        -  destory 改名 unmounted 为了更好的语义话，销毁和挂载相对应
      -  on前缀
        -  所有钩子都加了 on 前缀 

v-if 可以控制 子组件的初始化时机 


● 父子组件钩子执行顺序
  ○ 首先create mount update destroy 4个阶段顺序是不变的 ， 子组件的4个阶段插在 父组件的 beforeMount和mounted之间。
  ○ 加载阶段（用户进入 初始化）
    ■ beforeCreate    setup
    ■ created   setup
    ■ beforeMount
    ■ 子组件插在这里
      ● beforeCreate     setup
      ● created          setup 
      ● beforeMount
      ● mounted
    ■ mounted
  ○ 更新阶段 （用户操作 修改数据）
    ■ beforeUpdate
    ■ 子组件插在这里
      ● beforeUpdate
      ● updated
    ■ updated
  ○ 销毁阶段 （用户离开）
    ■ beforeDestroy
    ■ 子组件插在这里
      ● beforeDestroy
      ● destroyed
    ■ destroyed

## vue-router 路由跳转传参




## 动态组件
动态组件 component 
> component 组件  动态组件本质就是把组件当成一个变量去使用
应用场景有很多 比如同一个dom位置 需要根据条件展示不同的组件
比如弹窗内容 弹窗是同一个 但是内容不同 内容就用动态组件 

动态组件： 运用场景 当多个组件需要切换展示在同一组件中时 用 `<compoent :is="组件名"></compoent>` 传is为组件名 组件名是变量 可以动态
如下所示 Patients Students ReadTeacher 等组件 需要展示在 conponent组件   
类似于 router-view 多个子组件需要根据条件展示在 父组件的router-view的地方


动态组件 把组件当成一个变量去使用
动态路由 把路由 路径 当成一个变量去使用
动态属性 把属性名 :[xx]="xx" 当成一个变量去使用
 

## 异步组件

## KeepAlive组件
是什么：KeepAlive可以在动态切换组件时，缓存不显示的组件实例。
输入框内容没有丢失

通过 include / exclude 做 条件缓存

onActivated / activated：

onDeactivated / deactivated

应用场景 标签页

## 响应式数据 

## ref 和 reactive 
ref：可以放任意类型（数字、字符串、对象、数组），脚本里要 .value，模板自动解包；
• reactive：只能接收对象 / 数组 / Map / Set，不能直接放基本类型，直接访问属性，没有 .value；
• 官方现在更推荐优先用 ref，因为它规避了 reactive 的引用替换、解构丢响应的坑。

reactive1. 不能直接给 state 整体赋值新对象，会断开代理引用，响应失效：

reactive 整体赋值 会丢掉响应式 ref整体赋值不会丢
reactive解构也会丢响应式 ref可以解构
超大列表、不需要深层监听：shallowRef / shallowReactive，减少依赖追踪开销

## toRef
## 监听和计算属性

computed只能是同步的 ，watch 可以同步可以异步

推荐优先有watch 方便后续改为异步获取数据。


```js
import { ref, computed, watch } from 'vue'

const a = ref(1);
const b = computed({
  set(v) {
    a.value = v;
  }, 
  get() {
    return a.value;
  }
})

const c = watch(() => a.value, (newValue, oldValue) => {
  console.log(newValue, oldValue)
})

const props = defineProps({});
const data = ref(1);
watch(() => props.xxx, async () => {
  await nextTick();
  data.value = [props.xxx + 1]
}, 
{
  immediate: true,
  flush: 'pre',  // dom更新前调用
  flush: 'post', // dom更新后调用
  flush: 'sync', // 数据变化后立即同步执行 （ 慎用 会打破vue的异步批量更新优化 性能差）  
})
const data = computed(() => props.xxx)
 

1. watch需要手动指定依赖源 watcheffct 用哪个依赖哪个
2. watch需要手动配置是否初始化执行一次 watcheffct默认立即执行一次
3. watch可以拿到旧值 watcheffct拿不到旧值
4. watch颗粒度更细 可以通过if判断执行 watchedfct一定会执行 无法通过if拦截

computed watch watchEffect

deep: true, // 开启深度监听 注意有性能问题 慎用 
deep: 3, // vue3.5+ 可以传数字 表示深度为3层
immediate: true, // 初始化时 立即执行一次
once: true, // 只监听一次 Vue3.4+ 


暂停监听
恢复监听
停止监听

挂载时监听 
卸载时取消监听
```
 


 watch 在 keep-alive 下 
     
## nextTick
- nextTick就是 当我们修改数据，内存中的数据是同步修改，但页面上DOM是异步渲染的。nextTick可以确保在DOM更新之后执行，操作的是最新的DOM。

- nextTick  和 生命周期的更新阶段类似 
- 底层实现 支持Promise就用Promise实现 不支持就用setTimeout 等其他方式
- nextTick 就是 当我们修改数据，内存中的数据是同步修改的，
- 但 页面上DOM是异步渲染的 nextTick 可以确保在 DOM更新之后执行，操作的是最新的 DOM。


当我们修改响应式数据之后 希望在渲染之后执行一些操作。这些操作就放到nextTick里面， 比如拿最新的DOM 

## 异步批量更新
vue采用异步批量更新策略 好处是 缺点是 

## key属性
key可以传

key
是什么：key是虚拟dom的一个属性，使用一个唯一且稳定的值，来决定真实dom是否复用。
优缺点：如果传index或不传。缺点是增加了操作真实dom的次数
讲应用：应用场景是

    v-for中可以高效复用
    v-if中 可以防止复用 比如输入框会导致输入内容没有清空比如 后端返回的唯一id 或 Symbol() 
    dom上用key 可以刷新dom 


+ crypto.randomUUID()
+ Symbol()

key属性是xx 如何使用

keyValue++

<div key="keyValue"></div

- 单向数据流 vs 双向绑定 的区别：也就是说 双向绑定也是遵循单向数据流的
-

- defineProperty 和 Proxy 的区别
- vue2为什么不能监听 数组下标和对象新增属性  v2提供了$set $delete
- $set $delete 底层原理是什么

 
## 高阶组件
（可用hooks替换 vue2用高阶组件 vue3用hooks）

## 函数式组件

## 组合式函数 composables  hooks
组合式函数的核心是封装有状态的逻辑，一般情况下是在 vue组件里面调用和生命周期绑定，但不是必须和生命周期绑定。

一般是把vue文件里面的js逻辑抽离出来复用。

hooks用来复用有状态逻辑或拆分模块的 hooks的返回值是响应式数据 不建议把ref到hooks外部做全局通信。 应用场景 比如 需要接收props的值 做不同的数据处理 就可以用hooks 依然保持响应式
 hooks是把 容器组件里面的业务逻辑抽离出来，这也导致了 容器组件和展示组件的边界模糊。好处是业务逻辑复用。


 以前是 容器组件 + 展示组件 
 现在是 展示组件 + 多个颗粒度更细的hooks



展示组件一定是存在的


store和hooks
 
## 普通函数和组合式函数区别
 hooks 是 vue3 提供的一个叫组合式函数，类似 vue2 的 mixins

普通js函数是复用无状态逻辑，返回的值是最终值不会变化。比如lodash 或我们自己写防抖节流。
vue的hooks组合式函数是 复用有状态逻辑，返回的值会根据逻辑而变化。

hooks和组件差不多，hooks就是把组件的js逻辑抽离出来。 都有自己的状态，区别是 组件有template，hooks没有template

 组合式函数和store的区别 
hooks是复用有状态逻辑（状态是各自分开的）
store 是管理统一状态。状态只有一份。大家共享同一份。

 hooks函数的状态
- 写到函数内和函数外的区别
- 1 写到函数内 每次使用都是创建新的状态
- 2 写到函数内 每次使用都是返回同一个变量（相当于store 可以共享同一份状态）

- 不推荐 写到函数外，需要共享请使用 store 


 



## Vue插件
Vue插件是一个拥有 install() 方法的对象。 vue插件需要通过传给use方法 实现调用插件的install方法。

## vue组件
import xx from 'xxx.vue'  导出的vue组件到底是什么



## Vue是什么 =================================== Vue是什么 ==================== 
- Vue是构建用户界面的渐进式框架，它的核心思想是 响应式数据和组件化。 

## 响应式数据
- 数据响应式是什么
- https://cn.vuejs.org/guide/essentials/reactivity-fundamentals
回答模版
- 什么是响应式数据
- 底层原理 用了什么设计模式
- 应用场景
- 有哪些api 比如 ref reative

是什么：数据响应式是 数据改变后，依赖该数据的函数重新执行。常见的方案有 defineProperty 和 Proxy 。

优缺点：defineProperty缺点  针对 单个属性的监听
       Proxy 的好处proxy是针对整个对象监听，可以解决defineProperty的所有缺点

讲应用：平时开发中 需要渲染的数据定义为 响应式数据，不需要渲染的数据定义为普通变量
  观察者模式和 发布订阅模式

观察者模式和 发布订阅模式的区别 

defineProperty 的缺点：
1 只是针对单个属性监听 
2 后续追加的属性 不支持监听
3 影响原数组方法修改 也不支持监听

getter：当读取数据时，记录是哪些函数读取数据
setter：当修改数据时，就调用之前记录的函数。

响应式数据 需要引出 观察者模式和 发布订阅模式的区别

- Watcher 和 Dep 是多对多吗？	是的。一个 Watcher 对应多个 Dep（一个组件用到了多个响应式属性），一个 Dep 也对应多个 Watcher（一个属性被多个组件使用）。
- Vue 2 为什么不能检测数组索引修改？	defineProperty 可以监听索引，但出于性能考虑 Vue 没做。因为数组可能很大，监听每个索引成本高，所以只 hack 了 7 个变异方法。
- Vue 3 的 Proxy 有什么缺点？	无法兼容 IE，且不能直接代理原始值（如 ref 就是为了解决这个问题）。
- nextTick 和响应式有什么关系？	Vue 的更新是异步批量的。数据变化后不会立即更新 DOM，而是把 Watcher 放入队列，nextTick 的回调会在队列清空、DOM 更新后执行。




isRef() 
unref()​: 如果参数是 ref，则返回内部值，否则返回参数本身。 unref的返回值会丢失响应式 


ref()  ref(props.data) 是复制快照，适合保存历史值或非响应式数据 只是用props作为默认值  返回一个响应式数据

isProxy()
isReactive()
isReadonly()

## toRef和toRefs
toRef和toRefs 包裹 props。可以保持props的响应式链接， 而用 ref包裹props 是重新创建一个响应式 和之前的props断开链接

toRef() toRefs() toRef(props, 'data', {}) 和 toRefs(props)  都是为了让响应式数据保持链接 
```js
export function useWatchHistory(props) { 
  const { name, style } = toRefs(props);
  console.log(name.value, style.value);
  const data = toRef(props, 'data')
  console.log(data.value); 
  return { name, style, data }
}
import {useWatchHistory} from ''
const {name, style} = useWatchHistory(props); 
```
先一句话区分：
• toRef：拿一个对象的属性，生成一个和原对象保持联动的 ref（不是复制值）
• toRefs：批量把 reactive 对象所有属性转为 ref，是 toRef 的批量版
• toValue：把 ref、getter、普通值“拆开”拿到最终值，Vue3.3+ 新增，偏向安全取值

✅ 传入 reactive 对象：得到的 ref 具备完整响应联动，改了能更新页面（最常用场景）
• ✅ 传入普通 JS 对象：ref 和原属性双向同步，但对象本身不是响应式，不会驱动视图
• ✅ 传入 ref 里面的对象：比如 const data = ref({name:'x'})，toRefs(data.value) 也能用
• ❌ 不能传基本类型（数字、字符串），会报错
面试一句话
## toValue()

toValue可以把 ref的.value 和 getter 的return 的值取出来。

缺点是 丢失响应式 

toValue() 若参数是ref或getter就拿到值， 否则原样返回
## isRef
isRef 判断是不是ref 

## unref
unref是 会丢失响应式 ，把ref的 .value取出来 ,如果不是ref 就把值原样取出。

toValue 和 unref 有什么区别


## 组件化是什么

## 如何理解渐进式
    * 渐进式是指 随着项目逐渐复杂，Vue 可以引入 路由 状态管理等插件，实现轻量到复杂的开发体验。
 


## 透传 
v-bind="attrs"
```js
https://cn.vuejs.org/guide/components/attrs.html
“透传 attribute”指的是传递给一个组件，
却没有被该组件声明为 props 或 emits 的 attribute 或者 v-on 事件监听器。
最常见的例子就是 class、style 和 id。
```

## 容器组件 展示组件

展示组件是 从props接收数据，从emit接收事件。只做展示不做其他事情。
容器组件是 调用接口 处理数据 调用展示组件。 传递props和emit给展示组件。
容器组件和展示组件是 类时代产生的概念。hooks时代让两者边界变得模糊。经常是hooks + 展示组件 配合使用了。


 
容器组件 可以直接访问 store 或调用api 负责数据获取状态管理 调用展示组件，包含业务 不会包含UI。一般是放views下
 
展示组件 是纯粹的UI渲染，数据都是通过props接收 没有业务状态 只有自身的ui状态。包含ui不包含业务。



## store
store 是做全局状态管理一个数据仓库。
 
## Pinia
Pinia 是 Vue 的状态管理库，可以全局共享状态。
 
## option store 
state action getter 
```js 
const useXxxStore = defineStore("xxx", {
  state: () => ({}),
  action: {}, 
  getters: {},
}) 
```
 
## setup store  
state就是 ref
action就是 function
getter 就是 computed 
 
 
```js  
const useXxxStore = defineStore("xxx", () => {
  return {}
})
```
 

## 
vue中复用代码 可以通过 组件和组合式函数

## 自定义指令

- https://cn.vuejs.org/guide/reusability/custom-directives.html

自定义指令是 通过 app.directive方法 ，参数1是指令名 参数2是一个函数，使用指令会调用参数2。 

只有当所需功能只能通过直接的 DOM 操作来实现时，才应该使用自定义指令。
缺点不建议在组件上使用 

## 组件名字
defineOptions({ name: 'Sza' });
不支持 defineOptions 需要额外的script标签来导出name
 <script>export default {name: 'xx'}</script>

在组件自己的模板中递归引用自己时
在 Vue 开发者工具中的组件树显示时
在组件抛出的警告追踪栈信息中显示时
应用场景一 
● <keep-alive /> 的 include 和 exclude 属性根据组件的 name 进行匹配，如果想要条件性地被 keep-alive 缓存，就必须显式声明一个 name 属性。
应用场景二：
● 组件递归引用自己，在 Vue 组件中只需要引用的组件名称与当前组件 name 属性保持一直，组件是可以自己引用自己的，这点在编写类似于 Tree 树形组件时十分有用。需要注意的一点是，为避免死循环递归，请带上条件语句。


## v2和v3区别


```js
问：Vue2 和 Vue3 区别
 是什么：区别是  开发模式、生命周期、响应式原理、diff 算法、都有区别。
  
面试题 问 v2和v3的区别 
只需要 带出 有哪些点 即可 不需要对每一个点 深入说明  
当问到 某一个点 才进行详细介绍 
```