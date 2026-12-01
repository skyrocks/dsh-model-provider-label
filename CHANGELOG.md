# Changelog

## 0.1.1

- 注册改为 `priority: 10`：`conversation.input.model.label` 是 single 槽，宿主规则是
  **最小 priority 渲染**。`@skyrocks/dsh-go-model-limits`（priority 0）现在也会画
  `供应商 · 模型名`，所以两个都启用时由它接管，本插件静默让位，不会再出现
  `single slot ... already has a registration` 报错。
- 只启用本插件时行为不变。

## 0.1.0

- 首版：接管宿主的 `conversation.input.model.label` 扩展位，输入框的模型按钮显示
  `供应商 · 模型名`（供应商用 `--dsw-alias-label-tertiary` 淡化一档）。
- 下拉菜单的模型行保持宿主原样（模型名 + 角标），因为插槽一旦有贡献者就完全替代
  宿主兜底，插件自己按 `LlmModelBadge` 约定还原了角标文本。
- 纯客户端实现：Host 半只有空 `apply()`，不触网、不读配置、不写会话事件。