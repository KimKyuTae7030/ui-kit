// Lumen UI lint — 색 · 글자 크기는 토큰으로만. eslint.config.mjs 에:
//   import lumen from "./eslint.lumen.mjs";   export default [...lumen, ...그 밖의 설정];
const RAW_COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/i;
const COLOR_KEYS = /color|background|border|fill|stroke|outline|shadow/i;
// Tailwind 임의 값 중 막는 것: 어떤 유틸리티든 색 값, 그리고 글자 크기 · 둥글기 · 그림자의 길이 값 (너비 · 여백은 둔다)
const ARBITRARY_COLOR = /[a-z]-\[[^\]]*(?:#[0-9a-f]{3,8}|rgba?\(|hsla?\(|oklch\()[^\]]*\]/i;
const ARBITRARY_SIZE = /\b(?:text|rounded(?:-[a-z]+)?|shadow)-\[[^\]]*\d(?:\.\d+)?(?:px|rem)[^\]]*\]/i;

const noRawStyle = {
  meta: {
    type: "problem",
    docs: { description: "색 · 글자 크기를 토큰(var(--lm-*)) 대신 직접 쓰지 못하게 한다" },
    messages: {
      color: "색은 토큰으로 — {{value}} 대신 var(--lm-…) 를 쓰세요 (rules.md › 색 · 글자 · 모양)",
      fontSize: "글자 크기는 단계 토큰으로 — {{value}} 대신 var(--lm-text-…) 를 쓰세요",
      arbitrary: "Tailwind 임의 값 {{value}} 대신 토큰을 쓰세요",
    },
    schema: [],
  },
  create(context) {
    const text = (node) => (node.type === "Literal" ? String(node.value) : node.type === "TemplateLiteral" ? node.quasis.map((q) => q.value.cooked).join("") : null);
    return {
      // style={{ color: "#e11", fontSize: 13 }}
      "JSXAttribute[name.name='style'] Property"(node) {
        const key = node.key.name ?? node.key.value;
        const value = node.value.type === "Literal" ? node.value.value : text(node.value);
        if (value == null) return;
        if (key === "fontSize" && !String(value).startsWith("var(")) {
          context.report({ node: node.value, messageId: "fontSize", data: { value: String(value) } });
        } else if (COLOR_KEYS.test(key) && RAW_COLOR.test(String(value))) {
          context.report({ node: node.value, messageId: "color", data: { value: String(value).match(RAW_COLOR)[0] } });
        }
      },
      // className="bg-[#e11] text-[13px]"
      "JSXAttribute[name.name='className'] :matches(Literal, TemplateLiteral)"(node) {
        const value = text(node) ?? "";
        const match = value.match(ARBITRARY_COLOR) ?? value.match(ARBITRARY_SIZE);
        if (match) context.report({ node, messageId: "arbitrary", data: { value: match[0] } });
      },
    };
  },
};

export default [
  {
    files: ["**/*.{jsx,tsx}"],
    ignores: ["**/components/ui/**"], // 키트 파일 자체는 보지 않는다
    plugins: { lumen: { rules: { "no-raw-style": noRawStyle } } },
    rules: { "lumen/no-raw-style": "error" },
  },
];
