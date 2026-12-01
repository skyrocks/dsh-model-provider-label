# dsh-model-provider-label

English | [简体中文](README.md)

> Package: `@skyrocks/dsh-model-provider-label` (GitHub repo: `dsh-model-provider-label`)

A model offered by one provider is often offered by another as well (`deepseek-v4.1-flash`, `gpt-5`, …).
DSH draws only the model name on the composer's model button, so once you pick one you cannot tell which
provider is serving it.

With this plugin the button reads **`provider · model`**:

```
Alibaba Bailian · deepseek-v4.1-flash-1017
```

Rendering only: no Host requests, no logging, no model tokens.

## Install

```bash
dsh plugin add @skyrocks/dsh-model-provider-label
```

Or add the local directory on the **Plugins** page (**Add plugin**), then reload the window once.

## Coexisting with `dsh-go-model-limits`

`conversation.input.model.label` is a **single slot**: one registrant per priority;
different priorities mean "lowest priority renders" and the other stays silent.

This plugin registers `priority: 10`; `@skyrocks/dsh-go-model-limits` registers
`priority: 0` and renders `provider · model` itself, so nothing errors out and
nothing is drawn twice.

## What it changes

It contributes to one Host extension point, `conversation.input.model.label` (single-occupant, inline):

| Where | Without the plugin | With the plugin |
| --- | --- | --- |
| Composer model button | `deepseek-v4.1-flash-1017` | `Alibaba Bailian · deepseek-v4.1-flash-1017` |
| Model rows in the dropdown | model name (grouped by provider) | unchanged — the group heading already names the provider |

The provider name is the display name you gave that provider (its id when unnamed) and is drawn one step
lighter than the model name; both follow the Host's light and dark themes.

## Limits

- Only the composer button changes; dropdown rows keep the model name, because the menu is already grouped by provider.
- Display only: selection behaviour, request parameters, and the session log are untouched.
- When the window squeezes the button, the text still ellipsizes the Host way: `Alibaba Bailian · deepseek-v4.1-fla…`.
- The provider name comes from the catalog display name; the plugin never reads API keys, endpoints, or other connection settings.
- Requires the `conversation.input.model.label` extension point (the 0.2.2-rc.5 line); on an older Host the plugin renders nothing and the button stays as it was.

## License

MIT