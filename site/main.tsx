import "../src/styles/lumen.css";
import "./site.css";

import { type ComponentType, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

import { Kbd } from "@/components/ui/kbd";

import { COMPONENTS, type Design, DESIGNS, REPO_URL, SEARCH, sectionOf, SECTIONS, VERSION } from "./kit";
import { Changelog, ComponentPage, ComponentsIndex, DesignPage, Home, Install, Intro, NotFound, Tokens } from "./pages";
import { go, Icon, Prefs, ThemeToggle } from "./ui";

// ?design=warm&theme=dark 로 열 수 있다 — 화면 비교 테스트 · 링크 공유
const query = new URLSearchParams(location.search);
const saved = (key: string) => query.get(key) ?? localStorage.getItem(`lumen-${key}`);
const readPath = () => location.hash.replace(/^#\/?/, "");

function Page({ path }: { path: string }) {
  if (path === "") return <Home />;
  if (path.startsWith("c/")) return <ComponentPage name={path.slice(2)} />;
  const pages: Record<string, ComponentType> = {
    intro: Intro,
    install: Install,
    design: DesignPage,
    tokens: Tokens,
    components: ComponentsIndex,
    changelog: Changelog,
  };
  const Found = pages[path] ?? NotFound;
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
              <a href={`#/${page.path}`} aria-current={page.path === path ? "page" : undefined}>
                {page.title}
              </a>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

// 본문의 h2 로 목차를 만들고, 스크롤하면 지금 읽는 제목을 표시한다
function Toc({ path }: { path: string }) {
  const [items, setItems] = useState<{ id: string; text: string }[]>([]);
  const [active, setActive] = useState("");
  useEffect(() => {
    const headings = [...document.querySelectorAll<HTMLElement>(".article h2[id]")];
    setItems(headings.map((h) => ({ id: h.id, text: h.textContent ?? "" })));
    const onScroll = () => setActive(headings.filter((h) => h.getBoundingClientRect().top < 120).at(-1)?.id ?? "");
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [path]);
  if (!items.length) return <aside className="toc" />;
  return (
    <aside className="toc">
      <div className="toc-title">이 페이지</div>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          aria-current={item.id === active ? "location" : undefined}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          {item.text}
        </a>
      ))}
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
  const [design, setDesign] = useState<Design>(() => {
    const value = saved("design");
    return value && value in DESIGNS ? (value as Design) : "lumen";
  });
  const [dark, setDark] = useState(() => saved("theme") === "dark");
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const onHash = () => {
      setPath(readPath());
      scrollTo(0, 0);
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

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("dark", dark);
    if (design === "lumen") delete html.dataset.design;
    else html.dataset.design = design;
    localStorage.setItem("lumen-design", design);
    localStorage.setItem("lumen-theme", dark ? "dark" : "light");
  }, [design, dark]);

  const section = sectionOf(path);

  return (
    <Prefs.Provider value={{ design, setDesign, dark, setDark }}>
      <header className="site-header">
        <a className="brand" href="#/">
          <span className="brand-mark" />
          Lumen UI
          <span className="version">v{VERSION}</span>
        </a>
        <nav className="site-nav">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#/${s.pages[0].path}`} aria-current={s === section ? "page" : undefined}>
              {s.label}
            </a>
          ))}
        </nav>
        <div className="site-actions">
          <button className="search-button" onClick={() => setSearching(true)}>
            <Icon name="search" />
            검색
            <Kbd>⌘K</Kbd>
          </button>
          <ThemeToggle />
          <a className="lm-btn lm-btn--ghost lm-btn--icon" href={REPO_URL} aria-label="GitHub">
            <Icon name="github" />
          </a>
        </div>
      </header>

      {path === "" ? (
        <Home />
      ) : (
        <div className="docs">
          <Sidebar path={path} />
          <main className="article" key={path}>
            <Page path={path} />
          </main>
          <Toc path={path} />
        </div>
      )}

      <Search open={searching} onClose={() => setSearching(false)} />
    </Prefs.Provider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
