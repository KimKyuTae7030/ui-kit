// lumen/no-raw-style 확인 — pnpm check 가 돌린다
import { RuleTester } from "eslint";

import lumen from "./eslint.lumen.mjs";

const rule = lumen[0].plugins.lumen.rules["no-raw-style"];
const tester = new RuleTester({ languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } } });

tester.run("lumen/no-raw-style", rule, {
  valid: [
    `<p style={{ color: "var(--lm-danger)", fontSize: "var(--lm-text-sm)" }} />`,
    `<div style={{ width: 280, padding: "12px" }} />`,
    `<div className="flex gap-2 w-[280px] border-t-[3px]" />`,
    `<a href="#top" className="link" />`,
  ],
  invalid: [
    { code: `<p style={{ color: "#e11d48" }} />`, errors: [{ messageId: "color" }] },
    { code: `<p style={{ backgroundColor: "rgb(0 0 0)" }} />`, errors: [{ messageId: "color" }] },
    { code: `<p style={{ fontSize: 13 }} />`, errors: [{ messageId: "fontSize" }] },
    { code: `<p style={{ fontSize: "13.5px" }} />`, errors: [{ messageId: "fontSize" }] },
    { code: `<p className="bg-[#e11d48] p-2" />`, errors: [{ messageId: "arbitrary" }] },
    { code: "<p className={`text-[13px] ${x}`} />", errors: [{ messageId: "arbitrary" }] },
    { code: `<p className="rounded-[7px]" />`, errors: [{ messageId: "arbitrary" }] },
    { code: `<p className="hover:border-[oklch(0.5_0.1_20)]" />`, errors: [{ messageId: "arbitrary" }] },
  ],
});
console.log("lumen/no-raw-style: 통과");
