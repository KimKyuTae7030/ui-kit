import type { CSSProperties } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  CATEGORIES,
  CHANGES,
  COLOR_TOKENS,
  COMPONENTS,
  type Design,
  DESIGNS,
  type Example,
  INSTALL,
  REGISTRY_URL,
  REPO_URL,
  TEXT_TOKENS,
  VERSION,
} from "./kit";
import { Showcase } from "./showcase";
import { CodeBlock, CopyButton, DesignPicker, go, Icon, PageHead, Section, ThemeToggle, usePrefs } from "./ui";

const SHAPES: [string, CSSProperties][] = [
  ["--lm-radius", { borderRadius: "var(--lm-radius)" }],
  ["--lm-shadow", { boxShadow: "var(--lm-shadow)" }],
  ["--lm-shadow-lg", { boxShadow: "var(--lm-shadow-lg)" }],
];
// 화면 비교가 찍는 그림 수 = (모든 예시 + 쇼케이스) × 디자인 × 테마 — tests/visual.spec.ts 와 같은 셈
const SHOTS = (COMPONENTS.reduce((n, c) => n + c.examples.length, 0) + 1) * Object.keys(DESIGNS).length * 2;

export function Home() {
  const latest = CHANGES[0];
  return (
    <div className="home">
      <section className="hero">
        <a className="hero-news" href="#/changelog">
          <Badge>v{VERSION}</Badge>
          {latest.date} · 컴포넌트 {COMPONENTS.length}개 · 문서 사이트 새 구성
          <Icon name="arrow" />
        </a>
        <h1>
          토큰을 바꾸면
          <br />
          <em>모든 화면</em>이 바뀝니다
        </h1>
        <p className="hero-lead">
          Lumen UI는 shadcn 레지스트리로 배포하는 UI 키트입니다. props는 shadcn과 같고 모양은 CSS 토큰이 정해서, 기존
          화면에 import만 바꿔 새 디자인을 입힙니다.
        </p>
        <div className="hero-actions">
          <Button size="lg" onClick={() => go("components")}>
            컴포넌트 보기 <Icon name="arrow" />
          </Button>
          <Button size="lg" variant="outline" onClick={() => go("intro")}>
            시작하기
          </Button>
          <div className="command">
            <span>$</span>
            <code>{INSTALL}</code>
            <CopyButton text={INSTALL} label="" />
          </div>
        </div>
        <div className="hero-prefs">
          <DesignPicker />
          <ThemeToggle />
        </div>
      </section>

      <section className="showcase">
        <div className="showcase-label">키트로 만든 화면 — 위에서 디자인 · 테마를 바꿔 보세요</div>
        <div className="showcase-frame">
          <Showcase />
        </div>
      </section>

      <section className="stats">
        {[
          [COMPONENTS.length, "컴포넌트"],
          [Object.keys(DESIGNS).length, "디자인"],
          [2, "테마"],
          [SHOTS, "화면 비교 그림"],
        ].map(([n, label]) => (
          <div key={label}>
            <b>{n}</b>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="bento">
        {[
          ["intro", "시작하기", "레지스트리 등록부터 첫 컴포넌트까지 세 단계."],
          ["design", "기초", `디자인 ${Object.keys(DESIGNS).length}종 · 밝은/어두운 테마 · 토큰.`],
          ["components", "컴포넌트", `${COMPONENTS.length}개 — 미리보기 · 코드 · Props.`],
          ["changelog", "변경 이력", `v${VERSION} — 다시 받을 명령까지.`],
        ].map(([path, title, text]) => (
          <a key={path} href={`#/${path}`} className="bento-card">
            <Card>
              <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{text}</CardDescription>
              </CardHeader>
              <span className="bento-go">
                <Icon name="arrow" />
              </span>
            </Card>
          </a>
        ))}
      </section>

      <section className="recent">
        <h2>최근에 바뀐 것</h2>
        <ul>
          {latest.items.map((item) => (
            <li key={item.text}>
              <span className="mono">v{latest.version}</span>
              {item.text}
            </li>
          ))}
        </ul>
      </section>

      <footer className="footer">
        <span>
          Lumen UI · 사내 UI 키트의 구조를 개인 포트폴리오용으로 처음부터 다시 구현했습니다. 회사 코드 · 디자인은 들어
          있지 않습니다.
        </span>
        <a href={REPO_URL}>
          <Icon name="github" /> GitHub
        </a>
      </footer>
    </div>
  );
}

export function Intro() {
  return (
    <>
      <PageHead crumb="시작하기" title="소개">
        <p className="lead">
          Lumen UI는 shadcn 레지스트리로 배포하는 작은 UI 키트입니다. 컴포넌트를 npm 패키지가 아니라 소스 파일로
          받아서, 프로젝트가 고쳐 쓸 수 있습니다.
        </p>
      </PageHead>
      <Section id="ideas" title="핵심 생각">
        <div className="grid-2">
          {[
            ["모양의 원본은 CSS 한 파일", "컴포넌트는 lm-* 클래스만 붙입니다. 디자인을 바꾸는 것은 토큰 값을 바꾸는 것입니다."],
            ["props 는 shadcn 과 같음", "shadcn 으로 만든 기존 화면에 import 만 바꿔 새 디자인을 입힙니다."],
            ["registry.json 하나가 전부를 정함", "레지스트리, 이 사이트의 메뉴 · 검색, 화면 비교 대상이 모두 여기서 나옵니다."],
            ["보이는 코드 = 실제 예시", "코드 탭은 예시 파일 소스를 그대로 보여 줍니다. 미리보기와 어긋날 수 없습니다."],
          ].map(([title, text]) => (
            <Card key={title}>
              <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{text}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>
      <Section id="flow" title="만드는 흐름">
        <ol className="flow">
          <li>
            <b>토큰 · 컴포넌트 CSS</b> <code>src/styles/lumen.css</code>
          </li>
          <li>
            <b>컴포넌트</b> <code>src/components/ui/*.tsx</code> — shadcn props + 클래스
          </li>
          <li>
            <b>레지스트리</b> <code>registry.json</code> → <code>shadcn build</code> → <code>/r/*.json</code>
          </li>
          <li>
            <b>화면 비교</b> Playwright — 예시 × 디자인 × 테마 {SHOTS}장, 기준 그림은 CI 와 같은 도커 이미지에서
          </li>
          <li>
            <b>배포</b> GitHub Actions — 타입 검사 · 빌드 · 화면 비교를 통과하면 GitHub Pages
          </li>
        </ol>
      </Section>
      <Section id="stack" title="기술">
        <p>React 19 · TypeScript · Vite · shadcn registry · Playwright · GitHub Actions · GitHub Pages</p>
        <p>
          소스는 <a href={REPO_URL}>GitHub</a> 에 있습니다.
        </p>
      </Section>
    </>
  );
}

export function Install() {
  return (
    <>
      <PageHead crumb="시작하기" title="설치">
        <p className="lead">shadcn 이 설정된 React 프로젝트라면 세 단계로 씁니다.</p>
      </PageHead>
      <Section id="registry" title="1. 레지스트리 등록">
        <p>
          <code>components.json</code> 에 한 번 더합니다.
        </p>
        <CodeBlock label="components.json" code={JSON.stringify({ registries: { "@lumen": REGISTRY_URL } }, null, 2)} />
      </Section>
      <Section id="add" title="2. 컴포넌트 추가">
        <p>스타일 · utils 가 함께 들어옵니다.</p>
        <CodeBlock label="터미널" code="npx shadcn@latest add @lumen/button @lumen/card" />
      </Section>
      <Section id="css" title="3. 스타일 연결">
        <p>처음 한 번, 전역 CSS 에 한 줄을 더합니다. 경로는 전역 CSS 위치 기준입니다.</p>
        <CodeBlock label="src/index.css" code={'@import "./styles/lumen.css";'} />
        <CodeBlock label="src/app/globals.css (Next.js)" code={'@import "../styles/lumen.css";'} />
      </Section>
      <Section id="update" title="업데이트">
        <p>
          변경 이력에 적힌 항목을 <code>--overwrite</code> 로 다시 추가합니다. 프로젝트에서 고친 파일이면 먼저 견주어
          보세요.
        </p>
        <CodeBlock label="터미널" code="npx shadcn@latest add @lumen/lumen-styles --overwrite" />
      </Section>
    </>
  );
}

function DesignSample() {
  return (
    <div className="design-sample">
      <div className="row">
        <Button size="sm">저장</Button>
        <Button size="sm" variant="outline">
          취소
        </Button>
        <Badge>진행 중</Badge>
        <Switch defaultChecked aria-label="예시 스위치" />
      </div>
      <Input placeholder="이메일" />
      <Progress value={60} aria-label="예시 진행" />
    </div>
  );
}

export function DesignPage() {
  const { setDesign } = usePrefs();
  return (
    <>
      <PageHead crumb="기초" title="디자인 · 테마">
        <p className="lead">
          디자인 {Object.keys(DESIGNS).length}종은 토큰 이름이 같고 값만 다릅니다. 컴포넌트 코드는 그대로 두고{" "}
          <code>data-design</code> 하나로 바꿉니다.
        </p>
      </PageHead>
      <Section id="designs" title="디자인">
        <div className="design-cards">
          {(Object.keys(DESIGNS) as Design[]).map((id) => (
            <Card key={id}>
              <div data-design={id} className="design-preview">
                <DesignSample />
              </div>
              <CardHeader>
                <CardTitle>
                  {DESIGNS[id].label} {DESIGNS[id].note && <Badge variant="secondary">{DESIGNS[id].note}</Badge>}
                </CardTitle>
                <CardDescription>{DESIGNS[id].description}</CardDescription>
              </CardHeader>
              <Button variant="outline" size="sm" onClick={() => setDesign(id)}>
                이 디자인으로 사이트 보기
              </Button>
            </Card>
          ))}
        </div>
        <p>
          html 에 두면 앱 전체, 아무 요소에 두면 그 안만 바뀝니다 — 색 토큰을 <code>[data-design]</code> 마다 다시
          계산하기 때문입니다. 위 카드들이 그렇게 그려졌습니다.
        </p>
        <CodeBlock label="index.html" code={'<html data-design="warm">'} />
      </Section>
      <Section id="theme" title="테마">
        <p>
          html 에 <code>dark</code> 클래스를 두면 어두운 화면입니다. 디자인과 따로 고릅니다.
        </p>
        <CodeBlock label="index.html" code={'<html class="dark" data-design="mono">'} />
        <div className="row">
          <ThemeToggle /> 지금 화면에서 바꿔 보기
        </div>
      </Section>
    </>
  );
}

export function Tokens() {
  return (
    <>
      <PageHead crumb="기초" title="토큰">
        <p className="lead">
          모든 컴포넌트는 이 토큰만 씁니다. 디자인 · 테마를 바꾸면 아래 견본도 그 값으로 바뀝니다. 견본을 누르면{" "}
          <code>var(--이름)</code> 이 복사됩니다.
        </p>
        <DesignPicker />
      </PageHead>
      <Section id="color" title="색">
        <div className="swatches">
          {COLOR_TOKENS.map(([name, label]) => (
            <button key={name} className="swatch" onClick={() => navigator.clipboard.writeText(`var(${name})`)}>
              <span style={{ background: `var(${name})` }} />
              <b>{label}</b>
              <code>{name}</code>
            </button>
          ))}
        </div>
      </Section>
      <Section id="text" title="글자 크기">
        <div className="type-scale">
          {TEXT_TOKENS.map(([name, size, use]) => (
            <div key={name}>
              <span style={{ fontSize: `var(${name})` }}>가나다 Lumen</span>
              <code>{name}</code>
              <span className="muted">
                {size} · {use}
              </span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="shape" title="둥글기 · 그림자">
        <div className="shapes">
          {SHAPES.map(([name, style]) => (
            <div key={name}>
              <span className="shape" style={style} />
              <code>{name}</code>
            </div>
          ))}
        </div>
      </Section>
      <Section id="usage" title="코드에서 쓰기">
        <CodeBlock
          label="CSS"
          code={`.my-panel {\n  background: var(--lm-surface);\n  border: 1px solid var(--lm-border);\n  border-radius: var(--lm-radius);\n  color: var(--lm-fg);\n}`}
        />
      </Section>
    </>
  );
}

export function ComponentsIndex() {
  return (
    <>
      <PageHead crumb="컴포넌트" title="컴포넌트">
        <p className="lead">
          모두 shadcn 과 같은 props 입니다. 카드를 누르면 예시 · 코드 · Props 를 봅니다.{" "}
          <span className="mono muted">{COMPONENTS.length}개</span>
        </p>
        <div className="chips">
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              variant="outline"
              size="sm"
              onClick={() => document.getElementById(`cat-${category}`)?.scrollIntoView({ behavior: "smooth" })}
            >
              {category} <span className="muted">{COMPONENTS.filter((c) => c.category === category).length}</span>
            </Button>
          ))}
        </div>
      </PageHead>
      {CATEGORIES.map((category) => (
        <Section key={category} id={`cat-${category}`} title={category}>
          <div className="cards">
            {COMPONENTS.filter((c) => c.category === category).map((c) => {
              const First = c.examples[0].Demo;
              return (
                <a key={c.name} href={`#/c/${c.name}`} className="component-card">
                  <div className="thumb" inert>
                    <div className="thumb-inner">
                      <First />
                    </div>
                  </div>
                  <div className="component-card__text">
                    <b>
                      {c.title} <span className="en">{c.en}</span>
                    </b>
                    <span>{c.description}</span>
                  </div>
                </a>
              );
            })}
          </div>
        </Section>
      ))}
    </>
  );
}

function ExampleBlock({ example }: { example: Example }) {
  const Demo = example.Demo;
  return (
    <Tabs defaultValue="preview" className="example">
      <TabsList>
        <TabsTrigger value="preview">미리보기</TabsTrigger>
        <TabsTrigger value="code">코드</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">
        <div className="stage" data-example={example.id}>
          <Demo />
        </div>
      </TabsContent>
      <TabsContent value="code">
        <CodeBlock label="tsx" code={example.code} />
      </TabsContent>
    </Tabs>
  );
}

export function ComponentPage({ name }: { name: string }) {
  const doc = COMPONENTS.find((c) => c.name === name);
  if (!doc) return <NotFound />;
  const groups = [...new Set(doc.props.map((p) => p.component ?? ""))];
  return (
    <>
      <PageHead crumb={`컴포넌트 › ${doc.category}`} title={doc.title} en={doc.en}>
        <p className="lead">{doc.description}</p>
        <DesignPicker />
      </PageHead>
      {doc.examples.map((example) => (
        <Section key={example.id} id={example.id} title={example.title}>
          <ExampleBlock example={example} />
        </Section>
      ))}
      <Section id="install" title="추가">
        <CodeBlock label="터미널" code={`npx shadcn@latest add @lumen/${doc.name}`} />
      </Section>
      <Section id="props" title="Props">
        {groups.map((group) => (
          <div key={group} className="props">
            {group && <h3>{group}</h3>}
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>이름</TableHead>
                  <TableHead>타입</TableHead>
                  <TableHead>기본값</TableHead>
                  <TableHead>설명</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {doc.props
                  .filter((p) => (p.component ?? "") === group)
                  .map((p) => (
                    <TableRow key={p.name}>
                      <TableCell>
                        <code>{p.name}</code>
                      </TableCell>
                      <TableCell className="mono small">{p.type}</TableCell>
                      <TableCell className="mono small">{p.default || "—"}</TableCell>
                      <TableCell>{p.description}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
        ))}
      </Section>
    </>
  );
}

export function Changelog() {
  return (
    <>
      <PageHead crumb="변경 이력" title="변경 이력">
        <p className="lead">
          프로젝트에 영향이 있는 변경입니다. ‘다시 추가’에 적힌 항목을 <code>--overwrite</code> 로 다시 추가하면
          반영됩니다.
        </p>
      </PageHead>
      <div className="timeline">
        {CHANGES.map((change) => (
          <Section key={change.version} id={`v${change.version.replaceAll(".", "-")}`} title={`v${change.version}`}>
            <div className="timeline-date">{change.date}</div>
            <ul>
              {change.items.map((item) => (
                <li key={item.text}>
                  {item.breaking && <Badge variant="destructive">기존 화면이 바뀜</Badge>} {item.text}
                  {item.readd && (
                    <div className="readd">
                      <span className="muted">다시 추가</span>
                      {item.readd.map((name) => (
                        <a key={name} href={name === "lumen-styles" ? "#/tokens" : `#/c/${name}`}>
                          <Badge variant="outline">@lumen/{name}</Badge>
                        </a>
                      ))}
                      <CopyButton
                        label="명령 복사"
                        text={`npx shadcn@latest add ${item.readd.map((n) => `@lumen/${n}`).join(" ")} --overwrite`}
                      />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Section>
        ))}
      </div>
    </>
  );
}

export function NotFound() {
  return (
    <PageHead crumb="404" title="없는 페이지">
      <p className="lead">주소가 바뀌었거나 없는 페이지입니다.</p>
      <Button onClick={() => go("")}>첫 화면으로</Button>
    </PageHead>
  );
}
