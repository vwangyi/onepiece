 
##  v-model
v-model 等价于 
```js
<my-test :a.sync="value1" :b.sync="value2" />  

 vue3的v-model 
<my-test v-model="value" /> 
相当于
<my-test :modelValue="value" @update:modelValue="value = $event" />

<my-test v-model:abc="value" /> 
相当于
<my-test :abc="value" @update:abc="value = $event" />

```


## 响应式数据

## 数据双向绑定 
数据双向绑定是 数据变化界面自动更新，界面上的用户输入也会自动更新数据。
v-model 是数据双向绑定的语法糖。 
vue2采用 Object.defineProperty + 发布订阅模式 实现
vue3采用 Proxy + Reflect 实现


## v-model
v-model 是数据双向绑定的语法糖。 

双向绑定就是 v-bind和v-on的组合。


数据双向绑定 = v-model = v-bind v-on = 数据变化界面自动更新，界面上的用户输入也会自动更新数据 



v2和v3的区别是  
区别1：默认值
v2默认是 value 和 input 通过 model配置项的 model.prop 和 model.event 修改
v3默认是 modelValue 和 update:modelValue ，移除了model配置项 直接在 v-model 上直接传参数  通过 v-model:title="pageTitle" /> 

区别2：多个v-model
v2 多个v-model 需要使用 .async 修饰符
v3 直接可以支持多个v-model 

区别3 自定义修饰符 
v2的v-model不支持自定义修饰符 只有 .trim、.number、.lazy）。
v3的v-model支持自定义修饰符 例如 v-model.capitalize="pageTitle"，子组件可通过 modelModifiers prop 获取修饰符信息。

 
## defineModel
defineModel 返回的 ref 和父组件绑定的值同步。旧写法需要用 defineProps、defineEmits接收v-model。defineModel就简写为一句了。
defineModel就是一个语法糖。
```js
const title = defineModel('title', {}) 
<input v-model="title" >
```

defineModel 
const model = defineModel<string>({ default: '1' });
<HInput v-model="model" />
defineModel



## defineProperty + 发布订阅模式
Vue 2：Object.defineProperty + 发布订阅
Vue 2 通过 Object.defineProperty 把 data 中的每个属性改写成 getter/setter：

getter：在模板渲染时收集依赖（哪些 Watcher 用到了这个属性）

setter：当数据被修改时，通知所有依赖的 Watcher 重新计算并更新视图

配合 Observer（监听器）+ Dep（依赖收集）+ Watcher（订阅者）+ Compiler（模板编译） 组成完整的响应式系统。


## Proxy
Vue 3 改用 Proxy 代理整个对象，解决了 Vue 2 的几个痛点：

能监听新增/删除属性（Vue 2 需要 Vue.set/Vue.delete）

能监听数组索引和 length 变化

懒代理，性能更好

不需要递归遍历初始化


