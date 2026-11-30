
## Queries 查询
Queries 是什么 
用 useQuery 做数据查询，
## Mutations 变更
mutation 是什么 
用 useMutation 做数据变更。

## Query Invalidation
Query Invalidation 查询失效是什么


## 
stale-while-revalidate
Vue Query 默认采用 “stale-while-revalidate” 策略。当你再次访问同一数据时，它会立即返回缓存中的旧数据（保证界面响应速度），同时在后台自动重新请求以获取最新数据（保证数据新鲜度）。

## useMutation

useMutation 用于处理创建、更新、删除等副作用操作。它与 useQuery 最强大的联动在于 onSuccess 回调中的缓存失效


## 
通过 invalidateQueries，你无需手动重新获取数据或修改本地缓存。一旦缓存被标记为失效，所有使用该 queryKey 的组件都会自动更新，这极大地简化了数据变更后的同步逻辑。

## 
掌握上述核心后，便可在项目中实践。在进阶过程中，留意以下几点会让你的使用更顺畅：

1 善用响应式 queryKey：Vue Query 完美支持 Vue 的响应式系统。当查询依赖某个 ref（如 todoId）时，直接将其放入 queryKey 数组即可，Vue Query 会自动追踪变化并重新获取。

2 区分 isLoading 与 isFetching：isLoading 通常指首次加载（无缓存数据）；而 isFetching 在任何获取过程中（包括后台刷新）都为 true。用 isFetching 可以优雅地展示“正在后台更新...”的提示，而不阻塞界面。

3理解 staleTime：这是控制数据“新鲜度”的关键配置。默认 staleTime 为 0，意味着数据一获取完就“变旧”，窗口重新聚焦时就会触发后台刷新。对于不常变动的数据，设置合理的 staleTime 可以减少不必要的请求。

4坚守边界，避免与 Pinia 混用：一个常见的误区是将 Vue Query 获取的数据再同步到 Pinia 中，这会造成冗余和混乱。请保持服务端数据由 Vue Query 管理，客户端数据由 Pinia 管理，两者各司其职。

## 
你的学习路径可以概括为：
先理解“服务端状态”的定位，然后集中精力掌握 useQuery、useMutation 和 invalidateQueries 这三件套。

在项目中用起来，遇到缓存、分页、无限滚动等具体需求时，再针对性查阅官方文档的对应章节。

TanStack 官方文档是你最可靠的学习资源，其 Quick Start 页面用极简的代码勾勒出了全貌，值得反复参阅