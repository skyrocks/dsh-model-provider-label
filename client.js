// Client 半：让输入框那颗模型按钮显示「供应商 · 模型名」。
//
// 宿主默认只在按钮上画模型名（ModelSelect 的 trigger 只渲染 model.name），
// 所以两个供应商都提供 deepseek-v4.1-flash 这类同名模型时，选完看不出用的是
// 哪一家。宿主为这个位置留了扩展点 conversation.input.model.label：单占用、
// 内联，拿到的就是 { provider, model, placement, selected }。
//
// 该插槽一旦有贡献者就完全替代宿主兜底，所以 option（下拉里的模型行）必须自己
// 画一遍模型名和角标，否则菜单行会空掉。
//
// 手写 lazy-CJS bundle：脚本执行时只注册 factory，模块体在 materialize 时才运行。
window.__ModuleLoader__.load({
  id: "@skyrocks/dsh-model-provider-label",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    const React = require("react");
    const h = React.createElement;

    const SLOT = "conversation.input.model.label";
    const STYLE_ID = "dsh-model-provider-label-style";

    // 只借用宿主的主题 token：供应商比模型名淡一档，分隔点更淡，角标用与 Tag 接近的描边。
    const CSS = [
      ".dsh-mpl-provider{color:var(--dsw-alias-label-tertiary,#8b8f96)}",
      ".dsh-mpl-sep{margin:0 5px;color:var(--dsw-alias-label-quaternary,#b0b3b8)}",
      ".dsh-mpl-badge{display:inline-block;margin-left:5px;padding:0 5px;border-radius:999px;",
      "border:1px solid var(--dsw-alias-border-l2,rgba(128,128,128,.32));",
      "color:var(--dsw-alias-label-secondary,#6b7078);font-size:11px;line-height:15px;white-space:nowrap}",
      ".dsh-mpl-badge[data-tone=info]{color:var(--dsw-alias-state-business-primary,#247bbf);border-color:currentColor}",
      ".dsh-mpl-badge[data-tone=success]{color:var(--dsw-alias-state-success-primary,#2f9e63);border-color:currentColor}",
      ".dsh-mpl-badge[data-tone=warning]{color:var(--dsw-alias-state-warn-primary,#c58a1a);border-color:currentColor}",
    ].join("");

    function ensureStyle() {
      if (typeof document === "undefined") return () => {};
      if (document.getElementById(STYLE_ID) !== null) return () => {};
      const element = document.createElement("style");
      element.id = STYLE_ID;
      element.textContent = CSS;
      document.head.appendChild(element);
      return () => {
        element.remove();
      };
    }

    // ───────────────────────────────────────────────────────────
    // 角标：宿主兜底用 Tag + resolveText 渲染，插槽贡献者拿不到 resolveText，
    // 这里按 LlmModelBadge 的约定自己挑一种语言（字面量，或按小写语言 id 的译文）。
    // ───────────────────────────────────────────────────────────

    function activeLang() {
      const fromDocument =
        typeof document !== "undefined" && document.documentElement
          ? document.documentElement.lang || document.documentElement.getAttribute("lang")
          : "";
      const raw =
        fromDocument ||
        (typeof navigator !== "undefined" && navigator.language) ||
        "en";
      return String(raw).toLowerCase();
    }

    function resolveBadgeText(text) {
      if (typeof text === "string") return text;
      if (text === null || typeof text !== "object") return undefined;
      const lang = activeLang();
      const exact = text[lang];
      if (typeof exact === "string") return exact;
      const base = text[lang.split("-")[0]];
      if (typeof base === "string") return base;
      if (typeof text.en === "string") return text.en;
      for (const value of Object.values(text)) {
        if (typeof value === "string") return value;
      }
      return undefined;
    }

    function Badge(props) {
      const badge = props.badge;
      if (badge === undefined || badge === null) return null;
      const text = resolveBadgeText(badge.text);
      if (text === undefined || text.length === 0) return null;
      return h(
        "span",
        { className: "dsh-mpl-badge", "data-tone": badge.tone || "neutral" },
        text,
      );
    }

    // ───────────────────────────────────────────────────────────
    // 标签：trigger 加供应商前缀，菜单行保持宿主原来的「模型名 + 角标」
    // ───────────────────────────────────────────────────────────

    function ModelProviderLabel(props) {
      const provider = props.provider || {};
      const model = props.model || {};
      const placement = props.placement;
      const badge = h(Badge, { badge: model.badge });

      // option 是下拉里的可选模型行（外层已按供应商分组，标题写着供应商），
      // 只画模型名 + 角标；trigger 和 root 菜单的当前值都按「供应商 · 模型名」画。
      if (placement === "option") {
        return h(React.Fragment, null, model.name, badge);
      }

      const providerName =
        typeof provider.name === "string" && provider.name.length > 0
          ? provider.name
          : provider.id;
      return h(
        React.Fragment,
        null,
        h("span", { className: "dsh-mpl-provider" }, providerName),
        h("span", { className: "dsh-mpl-sep", "aria-hidden": "true" }, "·"),
        model.name,
        badge,
      );
    }

    // ───────────────────────────────────────────────────────────
    // 装配
    // ───────────────────────────────────────────────────────────

    function apply(ctx) {
      const slots = ctx.get("slots");
      if (slots === undefined) return;
      ctx.effect(() => ensureStyle());
      slots.inject(SLOT, () =>
        slots.register(
          // single 槽「最低优先级者渲染」：本插件让位给会同时画供应商与额度的
          // @skyrocks/dsh-go-model-limits（priority 0）；两个都启用时它接管，
          // 只装本插件时 priority 10 独立生效。
          { name: SLOT, id: "model-provider-label", order: 20, priority: 10 },
          ModelProviderLabel,
        ),
      );
    }

    exports.apply = apply;
    exports.inject = ["slots"];
    exports.__internals = { resolveBadgeText, ModelProviderLabel, CSS };
    return module.exports;
  },
});