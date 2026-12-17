import "../src/styles/lumen.css";
import "./site.css";

import { type ReactNode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import registry from "../registry.json";

// 제목 · 설명은 registry.json 하나에서 — 사이트와 레지스트리가 어긋나지 않는다
const DEMOS: Record<string, ReactNode> = {
  button: (
    <>
      <div className="row">
        <Button>저장</Button>
        <Button variant="secondary">보조</Button>
        <Button variant="outline">외곽선</Button>
        <Button variant="ghost">고스트</Button>
        <Button variant="destructive">삭제</Button>
        <Button variant="link">링크</Button>
      </div>
      <div className="row">
        <Button size="sm">작게</Button>
        <Button>기본</Button>
        <Button size="lg">크게</Button>
        <Button size="icon" aria-label="더하기">+</Button>
        <Button disabled>비활성</Button>
      </div>
    </>
  ),
  badge: (
    <div className="row">
      <Badge>새 기능</Badge>
      <Badge variant="secondary">초안</Badge>
      <Badge variant="outline">보관</Badge>
      <Badge variant="destructive">오류</Badge>
    </div>
  ),
  input: (
    <div className="stack">
      <Input placeholder="이메일" />
      <Input defaultValue="잘못된 값" aria-invalid="true" />
      <Input placeholder="비활성" disabled />
    </div>
  ),
  card: (
    <Card style={{ maxWidth: 360 }}>
      <CardHeader>
        <CardTitle>프로젝트 초대</CardTitle>
        <CardDescription>팀원이 함께 편집할 수 있어요.</CardDescription>
      </CardHeader>
      <CardContent>
        <Input placeholder="이메일 주소" />
      </CardContent>
      <CardFooter>
        <Button>초대</Button>
        <Button variant="ghost">취소</Button>
      </CardFooter>
    </Card>
  ),
};

const COMPONENTS = registry.items.filter((item) => item.type === "registry:ui");
const DESIGNS = { lumen: "Lumen (기본)", warm: "Warm", mono: "Mono" };
const REGISTRY_URL = new URL("r/", location.href.split(/[?#]/)[0]).href + "{name}.json"; // URL() 은 { } 를 인코딩한다
const query = new URLSearchParams(location.search); // ?theme=dark&design=warm — 화면 비교 테스트도 이걸로 연다

function Code({ children }: { children: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="code">
      <pre>{children}</pre>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigator.clipboard.writeText(children).then(() => setCopied(true))}
      >
        {copied ? "복사됨" : "복사"}
      </Button>
    </div>
  );
}

function Start() {
  return (
    <article>
      <h1>Lumen UI</h1>
      <p className="lead">
        shadcn 레지스트리로 배포하는 UI 키트입니다. props 는 shadcn 과 같고 모양은 CSS 토큰이 정하므로, shadcn 으로
        만든 화면에 import 만 바꿔 새 디자인을 입힐 수 있습니다.
      </p>
      <h2>1. 레지스트리 등록</h2>
      <p>
        <code>components.json</code> 에 한 번:
      </p>
      <Code>{JSON.stringify({ registries: { "@lumen": REGISTRY_URL } }, null, 2)}</Code>
      <h2>2. 컴포넌트 추가</h2>
      <Code>npx shadcn@latest add @lumen/button @lumen/card</Code>
      <h2>3. 스타일 연결</h2>
      <p>
        처음 한 번, 전역 CSS 에 <code>@import</code> 한 줄을 더합니다 — <code>src/index.css</code> 면{" "}
        <code>"./styles/lumen.css"</code>, <code>src/app/globals.css</code> 면 <code>"../styles/lumen.css"</code>.
        디자인은 <code>{'<html data-design="warm">'}</code>, 다크는 <code>{'<html class="dark">'}</code>.
      </p>
    </article>
  );
}

function App() {
  const [route, setRoute] = useState(location.hash.slice(2));
  const [dark, setDark] = useState(query.get("theme") === "dark");
  const [design, setDesign] = useState(query.get("design") ?? "lumen");

  useEffect(() => {
    const onHash = () => setRoute(location.hash.slice(2));
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("dark", dark);
    if (design === "lumen") delete html.dataset.design;
    else html.dataset.design = design;
  }, [dark, design]);

  const item = COMPONENTS.find((c) => c.name === route);

  return (
    <div className="site">
      <header className="site-header">
        <a className="site-logo" href="#/">
          Lumen UI
        </a>
        <select aria-label="디자인" value={design} onChange={(e) => setDesign(e.target.value)}>
          {Object.entries(DESIGNS).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
        <Button variant="outline" size="sm" onClick={() => setDark(!dark)}>
          {dark ? "라이트" : "다크"}
        </Button>
      </header>
      <nav className="site-nav">
        <a href="#/" aria-current={item ? undefined : "page"}>
          시작하기
        </a>
        {COMPONENTS.map((c) => (
          <a key={c.name} href={`#/${c.name}`} aria-current={c.name === route ? "page" : undefined}>
            {c.title}
          </a>
        ))}
      </nav>
      <main className="site-main">
        {item ? (
          <article>
            <h1>{item.title}</h1>
            <p className="lead">{item.description}</p>
            <div className="preview" data-testid="preview">
              {DEMOS[item.name]}
            </div>
            <h2>추가</h2>
            <Code>{`npx shadcn@latest add @lumen/${item.name}`}</Code>
          </article>
        ) : (
          <Start />
        )}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
