`v-model` 本质上是双向数据绑定的语法糖。在原生表单元素上，Vue 2 与 Vue 3 的行为基本一致；核心差异集中在**自定义组件**上：Vue 3 将默认 prop 从 `value` 改为 `modelValue`，默认事件从 `input` 改为 `update:modelValue`，并取消了 `.sync` 修饰符与 `model` 选项，改用 `v-model:参数名` 来支持多个双向绑定。

### 原生表单元素上的 v-model

无论 Vue 2 还是 Vue 3，`v-model` 在 `<input>`、`<textarea>`、`<select>` 上的底层机制相同，会根据控件类型自动展开为对应的属性和事件：

| 元素类型 | 绑定属性 | 监听事件 |
|---|---|---|
| 文本类 `<input>`、`<textarea>` | `value` | `input` |
| 复选框、单选框 | `checked` | `change` |
| `<select>` | `value` | `change` |

常用修饰符也一致：`.lazy`（转为 `change` 后同步）、`.number`（转数值）、`.trim`（去首尾空格）。

### Vue 2 与 Vue 3 的核心区别（自定义组件）

**1. 默认 prop 与事件名变更**

Vue 2 中，组件上的 `v-model` 固定等价于 `:value` + `@input`：
```html
<ChildComponent v-model="pageTitle" />
<!-- 等价于 -->
<ChildComponent :value="pageTitle" @input="pageTitle = $event" />
```

Vue 3 中，默认名改为 `modelValue` 与 `update:modelValue`：
```html
<ChildComponent v-model="pageTitle" />
<!-- 等价于 -->
<ChildComponent :modelValue="pageTitle" @update:modelValue="pageTitle = $event" />
```

**2. 自定义绑定名的方式不同**

Vue 2 若想改用其他 prop/事件名，必须在子组件中写 `model` 选项：
```js
export default {
  model: { prop: 'title', event: 'change' },
  props: { title: String }
}
```

Vue 3 移除了 `model` 选项，改为在 `v-model` 上直接传参数：
```html
<ChildComponent v-model:title="pageTitle" />
```
子组件中对应接收 `title` prop，并触发 `update:title` 事件。

**3. 多双向绑定与 `.sync` 的归宿**

Vue 2 若要对多个 prop 做双向绑定，需借助 `.sync` 修饰符：
```html
<ChildComponent :title.sync="pageTitle" :content.sync="pageContent" />
```

Vue 3 移除了 `.sync`，其功能被 `v-model:参数名` 取代，且允许同一组件上使用多个 `v-model`：
```html
<ChildComponent v-model:title="pageTitle" v-model:content="pageContent" />
```

**4. 自定义修饰符**

Vue 2 的 `v-model` 修饰符是硬编码的（如 `.trim`、`.number`、`.lazy`）。Vue 3 支持为组件自定义修饰符，例如 `v-model.capitalize="pageTitle"`，子组件可通过 `modelModifiers` prop 获取修饰符信息。

### Vue 3.4+ 的简化写法：`defineModel`

Vue 3.4 起，`<script setup>` 中推荐使用 `defineModel()` 宏来声明双向绑定，省去手动声明 prop 和 emit 的样板代码：
```vue
<!-- 子组件 -->
<script setup>
const model = defineModel()
</script>
<template>
  <input v-model="model" />
</template>
```
父组件直接 `v-model` 绑定即可。`defineModel()` 底层自动声明 `modelValue` prop 和 `update:modelValue` 事件，返回的 ref 与父组件值同步。

### 迁移要点速查

从 Vue 2 迁移到 Vue 3 时，自定义组件的 `v-model` 需要做两处改名：
- `props` 中的 `value` → `modelValue`
- `$emit('input', ...)` → `$emit('update:modelValue', ...)`

若原项目使用了 `.sync`，逐一替换为 `v-model:propName` 即可。