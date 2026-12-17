import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "../src/styles/lumen.css";
import "./site.css";

import { type ComponentType, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

import { Kbd } from "@/components/ui/kbd";

import { COMPONENTS, type Design, DESIGNS, pageOf, SEARCH, sectionOf, SECTIONS, VERSION } from "./kit";
import { Home } from "./home";
import {
  Changelog,
  ComponentPage,
  ComponentsIndex,
  DesignPage,
  NotFound,
  Request,
  Rules,
  Start,
  Story,
  Tokens,
  Update,
} from "./pages";
import { applyLook, CopyButton, DocFooter, go, Icon, type Look, lookOf, Prefs, ThemeToggle } from "./ui";

// ?design=warm&theme=dark 로 열 수 있다 — 화면 비교 테스트 · 링크 공유
const query = new URLSearchParams(location.search);
const saved = (key: string) => query.get(key) ?? localStorage.getItem(`lumen-${key}`);
// 합치기 전 주소로 들어와도 새 페이지로 잇는다
const MOVED: Record<string, string> = { intro: "story", ai: "start", install: "start/manual" };
const readPath = () => {
  const path = location.hash.replace(/^#\/?/, "");
  return MOVED[path] ?? path;
};

const PAGES: Record<string, ComponentType> = {
  update: Update,
  request: Request,
  design: DesignPage,
  tokens: Tokens,
  rules: Rules,
  components: ComponentsIndex,
  changelog: Changelog,
  story: Story,
};

function Page({ path }: { path: string }) {
  if (path.startsWith("c/")) return <ComponentPage name={path.slice(2)} />;
  if (pageOf(path) === "start") return <Start manual={path === "start/manual"} />;
  const Found = PAGES[path] ?? NotFound;
  return <Found />;
}

function Sidebar({ path }: { path: string }) {
  const section = sectionOf(path);
  if (!section) return <aside className="sidebar" />;
  let group: string | undefined;
  return (
    <aside className="sidebar">
      <div className="sidebar-title">
        {section.label}
        {section.id === "components" && <span className="mono muted">{COMPONENTS.length}</span>}
      </div>
      <nav>
        {section.pages.map((page) => {
          const heading = page.group !== group ? (group = page.group) : undefined;
          return (
            <div key={page.path}>
              {heading && <div className="sidebar-group">{heading}</div>}
              <a href={`#/${page.path}`} aria-current={page.path === pageOf(path) ? "page" : undefined}>
                {page.title}
              </a>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

// 본문을 마크다운으로 — 예시 무대 자리에는 그 예시 코드를 넣는다
function toMarkdown(root: HTMLElement, path: string) {
  const doc = COMPONENTS.find((c) => `c/${c.name}` === path);
  const text = (el: Element) => {
    const copy = el.cloneNode(true) as Element;
    copy.querySelectorAll("button").forEach((b) => b.remove());
    return (copy.textContent ?? "").replace(/\s+/g, " ").trim();
  };
  const out: string[] = [];
  const walk = (el: Element) => {
    for (const child of el.children) {
      const example = child.getAttribute("data-example");
      if (example) {
        const code = doc?.examples.find((e) => e.id === example)?.code;
        if (code) out.push("```tsx\n" + code + "\n```");
      } else if (child.matches(".stage--hero, [role=tablist], .design-picker-wrap, .crumb, .doc-footer, button")) {
        continue;
      } else if (/^H[1-3]$/.test(child.tagName)) {
        out.push(`${"#".repeat(Number(child.tagName[1]))} ${text(child)}`);
      } else if (child.tagName === "P") {
        out.push(text(child));
      } else if (child.tagName === "PRE") {
        out.push("```\n" + child.textContent + "\n```");
      } else if (child.tagName === "LI") {
        out.push(`- ${text(child)}`);
      } else if (child.tagName === "TABLE") {
        const rows = [...child.querySelectorAll("tr")].map((tr) => `| ${[...tr.children].map(text).join(" | ")} |`);
        out.push([rows[0], rows[0].replace(/[^|]+/g, " --- "), ...rows.slice(1)].join("\n"));
      } else {
        walk(child);
      }
    }
  };
  walk(root);
  return out.join("\n\n");
}

// 본문의 h2 · h3 로 목차를 만들고, 스크롤하면 지금 읽는 제목을 표시한다
function Toc({ path }: { path: string }) {
  const [items, setItems] = useState<{ id: string; text: string; level: number }[]>([]);
  const [active, setActive] = useState("");
  const [markdown, setMarkdown] = useState("");
  useEffect(() => {
    const article = document.querySelector<HTMLElement>(".article")!;
    // 미리보기 안(대화상자 제목 등)의 제목은 목차에 넣지 않는다
    const headings = [...article.querySelectorAll<HTMLElement>("h2[id], h3[id]")].filter((h) => !h.closest(".stage, dialog"));
    setItems(headings.map((h) => ({ id: h.id, text: h.textContent ?? "", level: h.tagName === "H3" ? 3 : 2 })));
    setMarkdown(toMarkdown(article, path));
    const onScroll = () => setActive(headings.filter((h) => h.getBoundingClientRect().top < 120).at(-1)?.id ?? "");
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [path]);
  return (
    <aside className="toc">
      <div className="toc-actions">
        <CopyButton text={markdown} label="마크다운 복사" />
        <a className="lm-btn lm-btn--ghost lm-btn--sm" href="llms.txt">
          <Icon name="file" />
          llms.txt
        </a>
      </div>
      {items.length > 0 && (
        <>
          <div className="toc-title">이 페이지에서</div>
          <nav className="toc-list">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-level={item.level}
                aria-current={item.id === active ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {item.text}
              </a>
            ))}
          </nav>
        </>
      )}
    </aside>
  );
}

// ⌘K · Ctrl+K · / 로 연다. ↑ ↓ 로 고르고 Enter 로 간다
function Search({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [text, setText] = useState("");
  const [at, setAt] = useState(0);
  const results = useMemo(() => {
    const words = text.toLowerCase().split(/\s+/).filter(Boolean);
    return SEARCH.filter((item) => words.every((w) => item.text.toLowerCase().includes(w))).slice(0, 12);
  }, [text]);

  useEffect(() => {
    if (open && !dialog.current?.open) {
      setText("");
      setAt(0);
      dialog.current?.showModal();
    }
    if (!open) dialog.current?.close();
  }, [open]);

  const pick = (path: string) => {
    onClose();
    go(path);
  };

  return (
    <dialog ref={dialog} className="search" onClose={onClose} onClick={(e) => e.target === dialog.current && onClose()}>
      <div className="search-box">
        <Icon name="search" />
        <input
          autoFocus
          placeholder="컴포넌트 · 페이지 · 토큰 검색"
          aria-label="검색"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setAt(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") setAt((i) => Math.min(i + 1, results.length - 1));
            else if (e.key === "ArrowUp") setAt((i) => Math.max(i - 1, 0));
            else if (e.key === "Enter" && results[at]) pick(results[at].path);
            else return;
            e.preventDefault();
          }}
        />
        <Kbd>Esc</Kbd>
      </div>
      <ul role="listbox" aria-label="검색 결과">
        {results.map((item, i) => (
          <li
            key={item.kind + item.title}
            role="option"
            aria-selected={i === at}
            onMouseEnter={() => setAt(i)}
            onClick={() => pick(item.path)}
          >
            <span>{item.title}</span>
            <span className="muted">{item.kind}</span>
          </li>
        ))}
        {!results.length && <li className="muted">‘{text}’ 에 맞는 것이 없습니다</li>}
      </ul>
    </dialog>
  );
}

function App() {
  const [path, setPath] = useState(readPath);
  const shown = useRef(path);
  const [look, setLook] = useState<Look>(() => {
    const value = saved("design");
    if (value && value in DESIGNS) return lookOf(value as Design);
    try {
      const mine = JSON.parse(localStorage.getItem("lumen-look") ?? "");
      if (mine.design === "mine") return mine;
    } catch {
      // 저장된 내 값이 없거나 깨졌으면 기본
    }
    return lookOf("lumen");
  });
  const [dark, setDark] = useState(() => saved("theme") === "dark");
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const onHash = () => {
      const next = readPath();
      // 같은 페이지 안에서 길만 바꾼 것(시작하기의 AI와 함께 ↔ 직접)이면 맨 위로 올리지 않는다
      if (pageOf(shown.current) !== pageOf(next)) scrollTo(0, 0);
      shown.current = next;
      setPath(next);
    };
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea, select");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearching(true);
      }
    };
    addEventListener("hashchange", onHash);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("hashchange", onHash);
      removeEventListener("keydown", onKey);
    };
  }, []);

  // 그리기 전에 입힌다 — 처음 열 때 기본 디자인이 깜박이지 않게
  useLayoutEffect(() => {
    applyLook(look, dark);
    localStorage.setItem("lumen-design", look.design === "mine" ? "" : look.design);
    localStorage.setItem("lumen-look", JSON.stringify(look));
    localStorage.setItem("lumen-theme", dark ? "dark" : "light");
  }, [look, dark]);

  const section = sectionOf(path);

  return (
    <Prefs.Provider value={{ look, setLook, dark, setDark, openSearch: () => setSearching(true) }}>
      <header className="site-header">
        <a className="brand" href="#/">
          <span className="brand-mark" />
          Lumen UI
          <span className="version">{VERSION}</span>
        </a>
        <nav className="site-nav">
          {SECTIONS.filter((s) => s.id !== "story").map((s) => (
            <a key={s.id} href={`#/${s.pages[0].path}`} aria-current={s === section ? "page" : undefined}>
              {s.label}
            </a>
          ))}
        </nav>
        <div className="site-actions">
          {/* 만든 과정은 메뉴 글자가 아니라 어디서든 보이는 버튼으로 */}
          <a className="lm-btn lm-btn--sm story-button" href="#/story" aria-current={path === "story" ? "page" : undefined}>
            만든 과정
          </a>
          <button className="search-button" onClick={() => setSearching(true)}>
            <Icon name="search" />
            검색
            <Kbd>⌘K</Kbd>
          </button>
          <ThemeToggle />
        </div>
      </header>

      {path === "" ? (
        <Home />
      ) : (
        <div className="docs">
          <Sidebar path={path} />
          <main className="article" key={pageOf(path)}>
            <Page path={path} />
            <DocFooter />
          </main>
          <Toc path={path} />
        </div>
      )}

      <Search open={searching} onClose={() => setSearching(false)} />
    </Prefs.Provider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
