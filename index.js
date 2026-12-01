// Host 半：本插件只改浏览器里的标签渲染，宿主不需要做任何事。
//
// 仍然导出空 apply，让 Loader 有一条可挂载的 host 行——客户端模块系统按
// loader 行把浏览器半侧送出去，没有这一行客户端就不会加载。
export function apply() {}