# dsh-model-provider-label

[English](README.en.md) | 简体中文

> 包名：`@skyrocks/dsh-model-provider-label`（GitHub 仓库名：`dsh-model-provider-label`）

在 **DeepSeek Harness** 里，一个供应商的模型常常也在另一个供应商上架（`deepseek-v4.1-flash`、`gpt-5` 这类）。
宿主默认在输入框那颗模型按钮上只画模型名，所以选完之后看不出当前用的是哪一家。

装上这个小插件，按钮变成 **`供应商 · 模型名`**：

```
阿里百炼 · deepseek-v4.1-flash-1017
```

纯前端渲染，不请求宿主、不写日志、不消耗模型 token。

![license](https://img.shields.io/badge/license-MIT-blue.svg)
![dsh](https://img.shields.io/badge/DSH-0.2.2--rc.5%20line-4d6bfe)
![node](https://img.shields.io/badge/node-%3E%3D18-339933)
![dependencies](https://img.shields.io/badge/runtime%20deps-0-6bd586)

## 装

```bash
dsh plugin add @skyrocks/dsh-model-provider-label
```

或者在 **插件** 页把本地目录加进来（**添加插件** → 选这个目录），装完刷新一次窗口。

## 与 `dsh-go-model-limits` 共存

`conversation.input.model.label` 是 **single 槽**：同一 priority 只能有一个注册者，
不同 priority 则是「最小 priority 渲染」，另一个静默让位。

本插件注册 `priority: 10`；`@skyrocks/dsh-go-model-limits` 注册 `priority: 0`，
并且它自己也会画 `供应商 · 模型名`。所以：

| 启用情况 | 按钮显示 |
| --- | --- |
| 两个都装 | `供应商 · 模型名`（额度插件画，下拉行带额度） |
| 只装本插件 | `供应商 · 模型名` |
| 只装额度插件 | `供应商 · 模型名` + 下拉行额度 |

不会互相报错，也不会两个都画。

## 它改了什么

只占宿主给的一个扩展位 `conversation.input.model.label`（单占用、内联），影响两处：

| 位置 | 装插件前 | 装插件后 |
| --- | --- | --- |
| 输入框模型按钮 | `deepseek-v4.1-flash-1017` | `阿里百炼 · deepseek-v4.1-flash-1017` |
| 下拉菜单的模型行 | （按供应商分组）模型名 | 不变，仍是模型名（分组标题已经写着供应商） |

供应商名用的是你在设置里给该供应商起的名字（没起名就是供应商 id），颜色比模型名淡一档；两者都跟随宿主的浅色/深色主题。

## 边界

- **只改输入框那颗按钮**，菜单里不重复加供应商（菜单本来就按供应商分组）。
- 只影响显示，**不改**选择逻辑、不改模型调用参数、不改会话记录；换模型的行为和官方完全一致。
- 按钮被窗口压窄时，文本仍然按宿主规则省略成 `阿里百炼 · deepseek-v4.1-fla…`。
- 供应商名取自目录里的显示名，插件不读你的 API Key、地址之类的连接配置。
- 需要 Harness 提供 `conversation.input.model.label` 这个扩展位（0.2.2-rc.5 一线）；宿主更老时插件不会渲染，按钮回到模型名。

## 卸载

**插件** 页关掉或移除即可，按钮立即恢复成只显示模型名。

## License

MIT