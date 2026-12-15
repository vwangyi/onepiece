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


> 父子间通信
```js
  // 通过v-bind:给子组件传递参数
  <my-div :age="18"></my-div> 
 // 子组件内部 用 props配置项 接收 模版中和watch可以拿到每次更新的值 

  // 通过v-on给子组件传递 事件函数 参数名是 onclick
  <my-div @onclick="func"></my-div>
 // 子组件实例对象 vm.$on('onclick', this.func)  一般不通过dom实例对象绑定 而是直接在模版中 @click=""
 // 子组件中 用this.$emit('事件参数名', '实参1')


  // 通过 插槽 给子组件传 一段dom结构 传递插槽 本质就是传递一个回调函数
  <my-div>
    <template v-slot:default="scope">我是dom结构,我收到的参数{{scope}}</template>
    <template v-slot:hello="scope">我是dom结构,我收到的参数{{scope}}</template>
  </my-div>
  // 子组件用 <slot name="default" :params="p"></slot> 接收

  // 通过ref拿到子组件实例对象 可以实现父组件调用子组件的方法

```
+ Vue组件通信
    - 组件通信，有 父子 兄弟 跨代 全局
    - 父子通信
        * 父子通信 只能传 3个东西 属性 事件 插槽
        * 属性和事件 用 props和emits 或 $attrs接收 ($attrs包含所有事件和属性 用porps和emit接收后 $attrs会自动剔除   )
        * 插槽用 slot标签 或 $slots接收
        - ref  
            1. ref 


           ref可以向外面抛方法 。 最后注意：少用ref 1. 直接拿组件里面的方法属性 这是不合理的 2.容易打破单向数据流  
           不建议用 但实际情况只能用那就用  element组件库用的多 antd用的少

        - defineExport 
    - 兄弟通信 
        * eventBus
    - 跨代通信
        * 用 provide 和 inject
    - 全局通信
        * 用 vuex 或 pinia 
 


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


 
## v-html v-text
```vue
            v-html="msg"  // 用来替换标签中的内容  会将标签中的内容当做html代码解析 
            v-text="msg"  // 用来替换标签中的内容 
            
v-text=''     v-text的取值 会替换掉标签体中所有内容 (不会解析标签 当文本字符串使用) {{}}
v-html=''     v-html的取值 会替换掉标签体中所有内容  (会解析标签) {{}} 不要在用户提交的内容上使用v-html

v-html 可以解析结构  解析的结构是 后端服务器提供的 因为我们信任后端服务器 不能是用户提供 我们不信任用户 可能导致攻击 

```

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

## 组件实例对象
+ v2 中 this 是 组件实例对象
+ setup 中使用 getCurrentInstance() 方法获取 组件实例对象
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
使用v-model是用性能 换取 开发效率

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
```javascript
ref属性 传值方式。

1 直接传字符串 
2 传函数 <div :ref="(el) =>  getDomRef(el, col)"  >

useTemplateRef() 

<div :ref="(el) =>  getDomRef(el, col)"  >

const refs = ref({});
function getDomRef(el, col) {
  if (el) {
      refs.value[`ref-${col.id }`] = el
  }
}  


    const inpRef = ref({});
    // columns.forEach(item => {
    //   const refName = `inpRef-${item.id}`;
    //   // inpRef.value[refName] = useTemplateRef(refName)
    //   inpRef.value[refName] = ref(refName)
    // })
```
```js
// defineExport({}); // 把传递的对象 挂载 当前组件实例的某个属性上   defineExport({}) 等价于 vm.exposed = {}; 
const vm = getCurrentInstance();
vm.exposed = {}; // 等价于 defineExport({}); 
```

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
 
```javascript
// 1 引入一个vue组件
  import AaaBbb from '路径'
// 2 在配置项中 注册组件
  components: { AaaBbb }
// 3 在template模板中 用-横杠 使用组件标签  可以使用动态组件 is是传递一个组件名变量 一般是引入多个组件 可以动态传递组件名实现动态组件渲染
  <aaa-bbb /> || <aaa-bbb></aaa-bbb> || <component :is="'AaaBbb'"/>
```



动态组件： 运用场景 当多个组件需要切换展示在同一组件中时 用 `<compoent :is="组件名"></compoent>` 传is为组件名 组件名是变量 可以动态  
如下所示 Patients Students ReadTeacher 等组件 需要展示在 conponent组件  
类似于 router-view 多个子组件需要根据条件展示在 父组件的router-view的地方


## template和render函数的区别
1）template适合简单的组件封装，render函数适合复杂的组件封装
2）template理解起来相对简单，但灵活性不高，性能低，而render灵活性较高，对使用者要求亦高
3）render函数渲染没有编译过程，相当于把代码直接给程序，所以容易出现错误，对使用者要求高
4）render函数较template优先级别高
不管是template语法糖 或 jsx 语法糖 最终都会转为 render函数 
封装组件用template还是render函数？？ 
Vue中render函数和template的区别
vue中一般 使用template来创建HTML,有时也会使用JavaScript来创建HTML，这时就需要render函数
render函数中有一个参数叫h也就是creatElement,render函数将createElement的返回值放到HTML中
createElement有3个参数：
第一个参数（必写参数，类型是字符串，对象，函数）主要用于提供DOM的html内容
第二个参数（可选，类型是对象）主要用于设置这个DOM的一些样式。属性，传的组件的参数，绑定事件之类的
第三个参数（可选，类型是数组）主要是指改节点下还有其他节点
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

ref与reactive 是 Vue 3 新推出的主要 API 之一，它们主要用于响应式数据的创建。

1、在 Vue 3 中 reactive 能做的，ref 也能做，reactive 不能做的，ref 也能做。

2、ref 函数创建的响应式数据，在模板中可以直接被使用，在 JS 中需要通过 .value 的形式才能使用。Reactive操作数据与读取数据：均不需要.value。

3、ref 函数可以接收原始数据类型与引用数据类型。reactive 函数只能接收引用数据类型，比如对象。

4、ref 底层还是使用 reactive 来做，ref 是在 reactive 上在进行了封装，增强了其能力，使它支持了对原始数据类型的处理。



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



## 问：tempalte、jsx、h函数的区别
在 vue 中 template模版 jsx h函数 3 种写法都可以描述界面html结构 

总结：

“所以，我的选择策略通常是：

1 首选模板，因为它简单、高效，能覆盖90%以上的业务场景。

2 当模板变得笨重、充满难以维护的v-if链时，我会考虑使用 JSX 来利用JavaScript的表达力。

3 只有在开发非常底层的组件或处理极度动态的渲染时，我才会动用最终的武器——h函数。

这三种方式并非互斥，而是相辅相成的。理解它们的差异，能帮助我们在合适的场景选择最合适的工具，从而写出更高效、更易维护的代码。”
  
1. template： 
使用场景：
*   绝大多数业务页面和组件。
*   对首屏渲染和更新性能有要求的场景。 

2. JSX： 
使用场景：
*   高阶组件 (HOC)：封装组件逻辑。
*   动态组件：根据数据动态生成标签名（如h1到h6）。
*   复杂的插槽处理。
*   组件库开发（如 Element Plus 的部分组件）。

3. h 函数 
使用场景：
*   通常不直接手写，除非是在非常底层的库开发中，或者为了避免引入 JSX 插件。
*   在 render 函数中直接返回极简结构。
 
1.  默认使用 template：
    这是 Vue 的精髓所在。它能让你写出结构清晰的代码，并自动获得最好的运行时性能。对于 95% 的业务开发，template 是最佳选择。

2.  遇到“模板语法写起来很痛苦”时，切换 JSX：
    当你发现自己在 template 中写了大量的 v-if、v-for 嵌套，或者需要复杂的 JS 逻辑来计算渲染结构时，不要犹豫，改用 JSX。代码的可维护性远比微小的性能损耗重要。

3.  避免手写 h 函数：
    除非你在写 Vue 插件或者极其简单的测试用例，否则 h 函数的嵌套写法会让代码难以阅读。如果需要渲染函数，请直接使用 JSX。
💡 进阶提示
如果你非常依赖 JSX 的灵活性，但又担心性能问题，可以关注 Vue 生态中的 Vapor 模式（或 vue-jsx-vapor 插件）。
它试图在保留 JSX 写法的同时，通过新的编译技术实现类似 template 的细粒度更新，从而解决 JSX 的性能痛点。
 


## vue中拿DOM
不推荐在vue中操作dom 违背vue的核心

```js 
// 1 首先通过 e.target 拿到当前被点击的dom
// 2 通过 打ref 拿到dom
// 3 document.querySelector('.item:last-child') 通过原生选择器拿到dom 
// 4 通过 this 拿到当前组件的实例 
```
## 动态class 和 动态tyle 
```js
字符串 多个字符串空格分隔
数组格式
对象格式
用在组件上面 会自动合并到组件的根元素上 和已有的class合并
``` 

## 最长递增子序列
 
- 最长递增子序列可以保证子序列在原序列中位置是不变的。
是什么：将复杂问题 拆分为 简单的重叠子问题，通过解决子问题来解决原问题。
https://www.bilibili.com/video/BV1u8411U7WL 、

最长递增子系列是什么最长递增子序列 可以保证 子序列在原序列中位置是不变的， 
  子序列不要求是连续的 子串必须是连续的vue3用了 动态规划 二分查找 贪心算法 回溯修正 
    来求最长递增子序列动态规划 
      是把一个复杂问题 分解为 多个小问题1.
        动态规划(dp)将复杂的问题分解为相同的子问题，
        求解子问题后将其存起来根据子问题之间的关系逐步求解二分查找每次都折半查找
          查找范围都会缩小一半2.二分查找在一组有序数组中，折半查找，提高查找效率，贪心算法每一步做选择 都选择局部最优解3. 贪心算法也叫贪婪算法，我们朝着一个大的目标前进, 在每一步做选择的时候，始终选择局部最优解回溯修正 
  为了解决贪心算法带来的问题时间复杂的是 O(n * log n)新建节点新建节点

- 扩展问题

- 什么是子序列 什么是子串？ 子序列不需要连续，子串必须是连续的 
- 最长递增子系列
- 是什么
- 最长递增子序列 可以保证 子序列在原序列中位置是不变的， 子序列不要求是连续的 子串必须是连续的
- vue3用了 动态规划 二分查找 贪心算法 回溯修正 来求最长递增子序列
- 动态规划 是把一个复杂问题 分解为 多个小问题

- 1.动态规划(dp)将复杂的问题分解为相同的子问题，求解子问题后将其存起来根据子问题之间的关系逐步求解

- 二分查找每次都折半查找 查找范围都会缩小一半

- 2.二分查找在一组有序数组中，折半查找，提高查找效率，

- 贪心算法每一步做选择 都选择局部最优解

- 3. 贪心算法也叫贪婪算法，我们朝着一个大的目标前进, 在每一步做选择的时候，始终选择局部最优解

- 回溯修正 为了解决贪心算法带来的问题
- 时间复杂的是 O(n * log n)


## diff算法 

diff是 对比两个虚拟DOM 实现最小量更新的算法，最复杂的情况是如何对比数组


vue2是采用 头头 尾尾 头尾 尾头 建立key映射表 的顺序来对比。
头头 尾尾 依次比对是处理 更新文本 的情况。
头尾 尾头 交叉比对是处理 移动节点 的情况。
建立key映射表是一个兜底处理，dom会删除重建，性能差


vue3是采用 最长递增子序列 来优化 移动节点，
只需要移动 最长递增子序列 之外的元素，而不是像v2那样移动所有元素，性能大大提升

它们的好处是 都用了 同层比较 都用了key值，v3的好处是 用js的性能换取浏览器渲染dom的性能


● 为什么要按照 头头 尾尾 头尾 尾头 的顺序比对？
  ○ 照时间复杂度递增来排序的 ， 为了优先处理 最常见的更新场景
● 建立旧数组key映射表 具体是怎样的?
  ○ { key: 下标， ... } 
  ○ 一个 map 对象，key 是旧数组的 key 值，value 是对应的下标
  ○ 新数组的 key 在映射表里面找 找不到就创建 找到就移动。
  ○ 这个循环查找 性能就不好 v3 用最长递增子系列 进行优化了 
● 最长递增子系列是怎么做的？ 
● 如何判断 dom 没有更新？
  ○ 打开 F12 把 dom 的文本进行修改 ，然后在点击更新
  ○ 修改后没有变说明 dom 是复用的 没有更新。
● 如何判断是同一个虚拟节点
  ○ 标签名 相同 且 key值相同
● 如何移动真实dom？ 插入一个已经存在的节点 就会移动
● 数组越界访问是 undefined 
● 生成数组细节
  ○ 数组长度
    ■ 是新数组剩余项的个数
  ○ 数组项
    ■ 初始值是0 表示创建DOM
    ■ 会根据旧数组项的key 在新数组里面对应的索引+1
    ■ 新数组里面找不到 旧数组项就应该删除
●  v3 时间复杂度 增加了   n * log n
  ○ v3的最长递增子序列的时间复杂度是 O (n * log n)  
  ○ 单从js来看 复杂度比v2 时间复杂度是O(n) 还高  js性能降低了
  ○ 但v3的最长递增子序列是 用js性能 换取 浏览器渲染DOM的性能
  ○ 所以整体来说 v3的性能高于v2
  



function diff(oldArr, newArr) {
    // 两个数组长度不一样 所以需要4个指针 
    let newStartIndex = 0, oldStartIndex = 0;
    let newEndIndex = newArr.length - 1, oldEndIndex = oldArr.length - 1;
    
    while() {
    
       /* 头头 - 开始 */
       if(sameNode(oldArr[oldStartIndex], newArr[newStartIndex])) { // 如果是同一个节点
           patch(); // 更新
           ++startIndex;
       }
       /* 头头 - 结束 */
      
       /* 尾尾 - 开始 */
       else if () {
         
       }
       /* 尾尾 - 结束 */
    }
}


旧数组项的剩余项(中间部份) 
const keyMap = {
  旧数组的key: 旧数组的index
}

新数组的剩余项组成的数组 求这个序列的最长递增子序列 
const arr = new Array(6).fill(0); // [0,0,0,0,0,0]

最长递增子序列就可以确定 哪些元素不用移动

            ● 成数组细节
              ○ 数组长度
                ■ 是新数组剩余项的个数
              ○ 数组项
                ■ 初始值是0 表示创建DOM
                ■ 会根据旧数组项的key 在新数组里面对应的索引+1
                ■ 新数组里面找不到 旧数组项就应该删除


/*
  第一优先级：头头比对、尾尾比对（最快、最理想的情况）

头头（旧前 vs 新前） 和 尾尾（旧后 vs 新后）：

为什么优先？ 因为这两种情况是性能最佳的场景。如果节点相同，意味着它们的位置极有可能根本没有发生变化。

操作成本：只需要进行简单的patchVnode（更新内容）即可，完全不需要进行任何DOM移动操作。只需要移动指针，计算成本极低。

常见场景：在列表的开头或末尾新增/删除一个项时，另一端的项就满足这种比对。

第二优先级：头尾比对、尾头比对（处理移动的常见情况）

头尾（旧前 vs 新后） 和 尾头（旧后 vs 新前）：

为什么其次？ 这两种情况预示着节点发生了跨度的移动。虽然需要移动DOM，但算法依然能通过一次比对就精准定位。

操作成本：需要一次patchVnode和一次insertBefore移动操作。成本比第一种高，但比最后一种低。

常见场景：将一个节点从列表头部移到尾部，或从尾部移到头部。例如 [A, B, C] -> [C, A, B]，第一轮头头（A vs C）不匹配，但尾头（C vs C）匹配，就能发现C从尾部移动到了头部。

最后优先级：暴力查找（最坏情况）

如果以上四种情况全部失败：

这才不得不使用最耗时的方案：拿新前节点的key去旧节点数组中遍历查找。

为什么最后？ 因为它的时间复杂度是O(n)，是成本最高的操作。可能会触发多次查找和移动。

常见场景：列表发生了完全无序的重排，或者中间插入了新项。

// patch 打补丁
function patch(oldVnode, newVnode) {
   if(oldVnode.sel === newVnode.sel && oldVnode.key === newVnode.key) {
     // 进行diff 

     // oldVnode ===  newVnode 什么都不做
    
     // oldVnode.children && newVnode.children // 最复杂情况 

   } else {
     // 不进行diff对比 直接 删除旧的 创建新的
   }
}
*/






## 11 
 
+ [你知道v-model的原理吗？说说看](https://github.com/haizlin/fe-interview/issues/560) 5
+ [你有使用过vue开发多语言项目吗？说说你的做法？](https://github.com/haizlin/fe-interview/issues/559) 3
+ [在使用计算属性的时，函数名和data数据源中的数据可以同名吗？](https://github.com/haizlin/fe-interview/issues/558) 3
+ [跟keep-alive有关的生命周期是哪些？描述下这些生命周期](https://github.com/haizlin/fe-interview/issues/551) 3
+ [你知道vue中key的原理吗？说说你对它的理解](https://github.com/haizlin/fe-interview/issues/545) 5
+ [你知道style加scoped属性的用途和原理吗？](https://github.com/haizlin/fe-interview/issues/506) 5
+ [你期待vue3.0有什么功能或者改进的地方？](https://github.com/haizlin/fe-interview/issues/489) 5
+ [在vue事件中传入$event，使用e.target和e.currentTarget有什么区别？](https://github.com/haizlin/fe-interview/issues/471) 5
+ [vue中什么是递归组件？举个例子说明下？](https://github.com/haizlin/fe-interview/issues/452) 5
+ [说说你对Object.defineProperty的理解](https://github.com/haizlin/fe-interview/issues/448) 5
+ [vue组件里写的原生addEventListeners监听事件，要手动去销毁吗？为什么？](https://github.com/haizlin/fe-interview/issues/447) 5
+ [vue组件里的定时器要怎么销毁？](https://github.com/haizlin/fe-interview/issues/446) 5
+ [vue组件会在什么时候下被销毁？](https://github.com/haizlin/fe-interview/issues/445) 3
+ [使用vue渲染大量数据时应该怎么优化？说下你的思路！](https://github.com/haizlin/fe-interview/issues/444) 5
+ `<template></template>`[有什么用？](https://github.com/haizlin/fe-interview/issues/439) 3
+ [说说你对slot的理解有多少？slot使用场景有哪些？](https://github.com/haizlin/fe-interview/issues/431) 5
+ [你有使用过动态组件吗？说说你对它的理解](https://github.com/haizlin/fe-interview/issues/430) 1
+ [你了解vue的diff算法吗？](https://github.com/haizlin/fe-interview/issues/425) 5
+ [vue如何优化首页的加载速度？](https://github.com/haizlin/fe-interview/issues/424) 5
+ [你知道nextTick的原理吗？](https://github.com/haizlin/fe-interview/issues/363) 5
+ [说说你对proxy的理解](https://github.com/haizlin/fe-interview/issues/359) 5
+ [用vue怎么实现一个换肤的功能？](https://github.com/haizlin/fe-interview/issues/357) 5
+ [有在vue中使用过echarts吗？踩过哪些坑？如何解决的？](https://github.com/haizlin/fe-interview/issues/356) 5
+ [vue性能的优化的方法有哪些？](https://github.com/haizlin/fe-interview/issues/354) 5
+ [SSR解决了什么问题？有做过SSR吗？你是怎么做的？](https://github.com/haizlin/fe-interview/issues/353) 5
+ [vue在created和mounted这两个生命周期中请求数据有什么区别呢？](https://github.com/haizlin/fe-interview/issues/348) 5
+ [vue父子组件双向绑定的方法有哪些？](https://github.com/haizlin/fe-interview/issues/347)  5
+ [vue怎么获取DOM节点？](https://github.com/haizlin/fe-interview/issues/346) 1
+ [你了解什么是高阶组件吗？可否举个例子说明下？](https://github.com/haizlin/fe-interview/issues/332) 3
+ [如何实现一个虚拟DOM？说说你的思路](https://github.com/haizlin/fe-interview/issues/325) 5
+ [说说你对SPA单页面的理解，它的优缺点分别是什么？](https://github.com/haizlin/fe-interview/issues/322) 5
+ [写出你常用的指令有哪些？](https://github.com/haizlin/fe-interview/issues/317) 5
+ [手写一个自定义指令及写出如何调用](https://github.com/haizlin/fe-interview/issues/316) 5
+ [DOM渲染在哪个周期中就已经完成了？](https://github.com/haizlin/fe-interview/issues/312) 5
+ [第一次加载页面时会触发哪几个钩子？](https://github.com/haizlin/fe-interview/issues/311) 5
+ [vue生命周期总共有几个阶段？](https://github.com/haizlin/fe-interview/issues/310) 5
+ [vue生命周期的作用是什么？](https://github.com/haizlin/fe-interview/issues/309) 5
+ [如何引入scss？引入后如何使用？](https://github.com/haizlin/fe-interview/issues/307)
+ [使用vue开发过程你是怎么做接口管理的？](https://github.com/haizlin/fe-interview/issues/306) 3
+ [你有封装过axios吗？主要是封装哪方面的？](https://github.com/haizlin/fe-interview/issues/303) 5
+ [如何中断axios的请求？](https://github.com/haizlin/fe-interview/issues/302) 5
+ [说说你对vue的mixin的理解，有什么应用场景？](https://github.com/haizlin/fe-interview/issues/287) 5
+ [SPA首屏加载速度慢的怎么解决？](https://github.com/haizlin/fe-interview/issues/286) 5
+ [v-if和v-for的优先级是什么？如果这两个同时出现时，那应该怎么优化才能得到更好的性能？](https://github.com/haizlin/fe-interview/issues/270) 5
+ [分别说说vue能监听到数组或对象变化的场景，还有哪些场景是监听不到的？无法监听时有什么解决方案？](https://github.com/haizlin/fe-interview/issues/269) 5
+ [$nextTick有什么作用？](https://github.com/haizlin/fe-interview/issues/268) 5
+ [说说你对keep-alive的理解是什么？](https://github.com/haizlin/fe-interview/issues/259) 5
+ [v-show和v-if有什么区别？使用场景分别是什么？](https://github.com/haizlin/fe-interview/issues/232) 5
+ [说说你对MVC、MVP、MVVM模式的理解 ](https://github.com/haizlin/fe-interview/issues/231)5
+ [vue和react有什么不同？使用场景是什么？](https://github.com/haizlin/fe-interview/issues/225) 5




## 问：$set 
+ 首先 defineProperty 是可以监听 通过下标来修改数组的 ，不采用defineProperty 而是用$set 是因为 
+ 基于 用户 对 数据类型使用习惯的权衡，
    - 当定义数组时，更倾向于 大量的多条数据，
    - 当定义对象时，更倾向于 少量的固定数据，
    - 这样设计的好处是  牺牲 用户体验 换取 性能稳定 
+ 尤雨溪在 issue 上回答过这个问题 



## 异步组件/延迟组件？

+ 异步组件 
    - 是什么
        * 异步组件就是异步加载的组件
    - 应用场景
        * 初始化不需要显示的组件 可以用异步组件优化 当用户需要看的时候 才加载
        * 路由懒加载 也是异步组件实现的
    - 好处
        * 提高用户体验，加快页面的载入速度，同时减少初始加载时的资源消耗。


## keep-alive用法

是什么  用来缓存切换隐藏的组件实例 
好处
缺点
应用场景 Tab栏切换等


## keep-alive生命周期钩子
activated deactivated 激活和失活 触发 
mounted unmounted 只有首次挂载和彻底销毁时触发


## keep-alive的include属性 

include是白名单  只有匹配的组件会被缓存（支持字符串、正则、数组）：表示哪些组件会被缓存 

  <keep-alive :include="['ComponentA', 'ComponentB']">
 
## keep-alive 的exclude属性
include是黑名单 匹配的组件**不会**被缓存：

## keep-alive 动态设置 include/exclude
```js
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 默认只缓存列表页
const cachedComponents = ref(['ListPage'])

watch(
  () => route.fullPath,
  () => {
    const { name, meta } = route
    if (meta.keepAlive && name && !cachedComponents.value.includes(name)) {
      cachedComponents.value.push(name)
    }
  },
  { immediate: true }
)


比如场景：当前列表页 跳转详情页 再回来 需要keep-alive，当前列表页 跳转 不是详情页 回来 不需要keep-alive 
，因为跳转的目标是后端动态配置的。
也就是说 需要动态设置 include 

从详情页返回退出 
```

## keep-alive max属性

max属性是 限制最多缓存多少个组件实例，超出时会**自动淘汰最久未访问的**（LRU 策略）：
 
好处：避免缓存过多导致内存溢出

  <!-- 最多缓存 5 个组件 -->
  <keep-alive :max="5">

 

 