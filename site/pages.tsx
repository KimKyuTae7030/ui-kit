import { type CSSProperties, useEffect, useRef, useState } from "react";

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
  ISSUES_URL,
  lastChange,
  REGISTRY_URL,
  REPO_URL,
  SECTIONS,
  SHOTS,
  TEXT_TOKENS,
  VERSION,
} from "./kit";
import { CodeBlock, CopyButton, DesignPicker, go, Icon, InstallBox, PageHead, Section, Sub, usePrefs } from "./ui";

const section = (id: string) => SECTIONS.find((s) => s.id === id)!;
const START = section("start");
const FOUNDATIONS = section("foundations");
const COMPONENTS_SECTION = section("components");
const CHANGELOG = section("changelog");

/* ───────── 시작하기 ───────── */

export function Intro() {
  return (
    <>
      <PageHead section={START} title="소개">
        <p className="lead">
          Lumen UI는 shadcn 레지스트리로 배포하는 UI 키트입니다. 필요한 것만 소스 파일로 추가하고, 새 판이 나오면 같은
          명령으로 다시 추가합니다. 모양은 CSS 토큰이 정해서 디자인 · 테마를 값만 바꿔 갈아입힙니다.
        </p>
      </PageHead>
      <div className="stat-cards">
        {[
          [`v${VERSION}`, "지금 판", CHANGES[0].date],
          [COMPONENTS.length, "컴포넌트", CATEGORIES.join(" · ")],
          [Object.keys(DESIGNS).length, "디자인 · 두 테마", Object.values(DESIGNS).map((d) => d.label).join(" · ")],
          [SHOTS, "화면 비교", "예시 × 디자인 × 테마"],
        ].map(([n, label, sub]) => (
          <Card key={label}>
            <b>{n}</b>
            <span>{label}</span>
            <small>{sub}</small>
          </Card>
        ))}
      </div>
      <Section id="principles" title="원칙">
        <div className="principles">
          {[
            ["모양의 원본은 CSS 한 파일", "컴포넌트는 lm-* 클래스만 붙입니다. 디자인을 바꾸는 것은 토큰 값을 바꾸는 것입니다."],
            ["shadcn 과 같은 사용법", "props · API 는 shadcn 그대로 두고 모양만 입혔습니다. 기존 화면은 import 만 바꿉니다."],
            ["레지스트리로 추가", "코드를 복사하지 않고 shadcn add 로 추가합니다. 스타일 · utils 가 함께 따라옵니다."],
            ["보이는 코드 = 실제 예시", "코드 탭은 예시 파일 소스를 그대로 보입니다. 미리보기와 어긋날 수 없습니다."],
          ].map(([title, text]) => (
            <Card key={title}>
              <span className="principle-dot" />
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
            <b>화면 비교</b> Playwright — 예시 × 디자인 × 테마 {SHOTS}장. 기준 그림은 CI 와 같은 도커 이미지에서
          </li>
          <li>
            <b>배포</b> GitHub Actions — 타입 검사 · 빌드 · 화면 비교를 통과하면 GitHub Pages
          </li>
        </ol>
      </Section>
      <Section id="roles" title="역할마다 볼 곳">
        <ul className="link-list">
          <li>
            <b>디자인</b> — <a href="#/design">디자인 · 테마</a> · <a href="#/tokens">토큰</a>
          </li>
          <li>
            <b>개발</b> — <a href="#/install">직접 시작</a> · <a href="#/components">컴포넌트</a> ·{" "}
            <a href="#/update">업데이트 · 문제 해결</a>
          </li>
          <li>
            <b>소스</b> — <a href={REPO_URL}>GitHub 저장소</a> (React 19 · TypeScript · Vite · Playwright · GitHub Actions)
          </li>
        </ul>
      </Section>
    </>
  );
}

export function Install() {
  return (
    <>
      <PageHead section={START} title="직접 시작">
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
      <Section id="design" title="디자인 · 다크">
        <p>
          html 에 <code>data-design</code> 과 <code>dark</code> 클래스를 둡니다. 자세한 것은{" "}
          <a href="#/design">디자인 · 테마</a>.
        </p>
        <CodeBlock label="index.html" code={'<html class="dark" data-design="warm">'} />
      </Section>
    </>
  );
}

export function Update() {
  return (
    <>
      <PageHead section={START} title="업데이트 · 문제 해결">
        <p className="lead">새 판은 변경 이력에 적힌 항목을 다시 추가하면 반영됩니다. 막히면 아래부터 보세요.</p>
      </PageHead>
      <Section id="update" title="업데이트">
        <p>
          <a href="#/changelog">변경 이력</a>의 ‘다시 추가’ 명령을 복사해 실행합니다. <code>--overwrite</code> 는 묻지 않고
          덮어씁니다 — 프로젝트에서 고친 파일이면 먼저 git 으로 견주어 보세요.
        </p>
        <CodeBlock label="터미널" code="npx shadcn@latest add @lumen/lumen-styles --overwrite" />
      </Section>
      <Section id="troubleshooting" title="문제 해결">
        <div className="faq">
          {[
            ["모양이 하나도 안 입혀져요", "전역 CSS 에 lumen.css @import 가 있는지 보세요. 경로는 전역 CSS 파일 위치 기준입니다."],
            ["@/lib/utils 를 못 찾아요", "tsconfig 의 paths 에 \"@/*\": [\"./src/*\"] 가 있어야 합니다. shadcn init 이 만든 설정 그대로면 됩니다."],
            ["className 으로 준 Tailwind 유틸리티가 안 먹어요", "lumen.css 의 컴포넌트 규칙은 @layer components 안에 있어 유틸리티가 이깁니다. @import 가 Tailwind 보다 뒤에 있는지 보세요."],
            ["다크 테마가 안 바뀌어요", "html 에 class=\"dark\" 가 붙는지 보세요. 시스템 설정을 따르려면 앱이 matchMedia 로 읽어 붙입니다."],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}

export function Request() {
  return (
    <>
      <PageHead section={START} title="추가 요청">
        <p className="lead">없는 컴포넌트 · 고칠 점은 GitHub 이슈로 남겨 주세요.</p>
      </PageHead>
      <Section id="how" title="남기는 법">
        <ol className="flow">
          <li>
            <b>무엇을</b> — 쓰고 싶은 화면 · 동작을 적습니다. 비슷한 컴포넌트가 있으면 함께.
          </li>
          <li>
            <b>왜</b> — 지금 있는 것으로 안 되는 까닭.
          </li>
          <li>
            <b>받으면</b> — 레지스트리 · 문서 예시 · 화면 비교까지 함께 더하고, 변경 이력에 적습니다.
          </li>
        </ol>
        <div className="row">
          <Button onClick={() => open(ISSUES_URL)}>
            이슈 남기기 <Icon name="external" />
          </Button>
        </div>
      </Section>
    </>
  );
}

/* ───────── 기초 ───────── */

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
      <PageHead section={FOUNDATIONS} title="디자인 · 테마">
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
                미리보기를 이 디자인으로
              </Button>
            </Card>
          ))}
        </div>
        <p>
          html 에 두면 앱 전체, 아무 요소에 두면 그 안만 바뀝니다 — 색 토큰을 <code>[data-design]</code> 마다 다시
          계산하기 때문입니다. 이 사이트도 문서 틀은 그대로 두고 미리보기에만 디자인을 입힙니다.
        </p>
        <CodeBlock label="index.html" code={'<html data-design="warm">'} />
      </Section>
      <Section id="theme" title="테마">
        <p>
          html 에 <code>dark</code> 클래스를 두면 어두운 화면입니다. 디자인과 따로 고릅니다.
        </p>
        <CodeBlock label="index.html" code={'<html class="dark" data-design="mono">'} />
      </Section>
    </>
  );
}

const SHAPES: [string, CSSProperties][] = [
  ["--lm-radius", { borderRadius: "var(--lm-radius)" }],
  ["--lm-shadow", { boxShadow: "var(--lm-shadow)" }],
  ["--lm-shadow-lg", { boxShadow: "var(--lm-shadow-lg)" }],
];

const ALL_TOKENS = [
  ...COLOR_TOKENS.map(([n, label]) => [n, label]),
  ...TEXT_TOKENS.map(([n, , use]) => [n, use]),
  ...SHAPES.map(([n]) => [n, n === "--lm-radius" ? "둥글기" : "그림자"]),
];

export function Tokens() {
  const { design, dark } = usePrefs();
  const ref = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  // 고른 디자인 · 테마에서 토큰이 실제로 무슨 값인지 읽는다 — html 의 dark 클래스가 붙은 다음 프레임에
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const style = getComputedStyle(ref.current!);
      setValues(Object.fromEntries(ALL_TOKENS.map(([n]) => [n, style.getPropertyValue(n).trim()])));
    });
    return () => cancelAnimationFrame(id);
  }, [design, dark]);
  return (
    <>
      <PageHead section={FOUNDATIONS} title="토큰">
        <p className="lead">
          모든 컴포넌트는 토큰(<code>--lm-*</code>)만 씁니다. 디자인을 고르면 아래 견본과 토큰 표가 그 디자인의 값으로
          바뀝니다.
        </p>
        <DesignPicker />
      </PageHead>
      <div ref={ref} data-design={design}>
        <Section id="glance" title="한눈에 보기">
          <p>견본을 누르면 토큰 이름이 복사됩니다.</p>
          <div className="glance">
            <div className="glance-label">색</div>
            <div className="swatches">
              {COLOR_TOKENS.map(([name, label]) => (
                <button key={name} className="swatch" onClick={() => navigator.clipboard.writeText(`var(${name})`)}>
                  <span style={{ background: `var(${name})` }} />
                  <b>{label}</b>
                  <code>{name}</code>
                </button>
              ))}
            </div>
            <div className="glance-split">
              <div>
                <div className="glance-label">글자 단계</div>
                <div className="type-scale">
                  {TEXT_TOKENS.map(([name, size]) => (
                    <div key={name}>
                      <span style={{ fontSize: `var(${name})` }}>가나다 Aa</span>
                      <code>{size}</code>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="glance-label">둥글기 · 그림자</div>
                <div className="shapes">
                  {SHAPES.map(([name, style]) => (
                    <div key={name}>
                      <span className="shape" style={style} />
                      <code>{name}</code>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>
        <Section id="usage" title="코드에서 쓰기">
          <CodeBlock
            label="CSS"
            code={`.my-panel {\n  background: var(--lm-surface);\n  border: 1px solid var(--lm-border);\n  border-radius: var(--lm-radius);\n  color: var(--lm-fg);\n  font-size: var(--lm-text-md);\n}`}
          />
        </Section>
        <Section id="table" title={`토큰 (${DESIGNS[design].label} · ${dark ? "어두운" : "밝은"})`}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>토큰</TableHead>
                <TableHead>쓰임</TableHead>
                <TableHead>지금 값</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ALL_TOKENS.map(([name, use]) => (
                <TableRow key={name}>
                  <TableCell>
                    <code>{name}</code>
                  </TableCell>
                  <TableCell>{use}</TableCell>
                  <TableCell className="mono small">{values[name]}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Section>
      </div>
    </>
  );
}

/* ───────── 컴포넌트 ───────── */

export function ComponentsIndex() {
  const { design } = usePrefs();
  return (
    <>
      <PageHead section={COMPONENTS_SECTION} title="컴포넌트" count={COMPONENTS.length}>
        <p className="lead">모두 shadcn 과 같은 props 로 씁니다. 카드를 누르면 예시 · 코드 · Props 를 봅니다.</p>
        <div className="chips">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              className="chip"
              onClick={() => document.getElementById(`cat-${category}`)?.scrollIntoView({ behavior: "smooth" })}
            >
              {category} <span>{COMPONENTS.filter((c) => c.category === category).length}</span>
            </button>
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
                  <div className="thumb" inert data-design={design}>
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

function Stage({ example, hero }: { example: Example; hero?: boolean }) {
  const { design } = usePrefs();
  const Demo = example.Demo;
  return (
    <div className={hero ? "stage stage--hero" : "stage"} data-design={design} data-example={hero ? undefined : example.id}>
      <Demo />
    </div>
  );
}

function PreviewCode({ example, hero }: { example: Example; hero?: boolean }) {
  return (
    <Tabs defaultValue="preview" className="preview-code">
      <TabsList aria-label={`${example.title} 미리보기 · 코드`}>
        <TabsTrigger value="preview">미리보기</TabsTrigger>
        <TabsTrigger value="code">코드</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">
        <Stage example={example} hero={hero} />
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
  const changed = lastChange(doc.name);
  const groups = [...new Set(doc.props.map((p) => p.component ?? doc.en))];
  return (
    <>
      <PageHead section={COMPONENTS_SECTION} crumb={doc.category} title={doc.title} en={doc.en}>
        <p className="lead">{doc.description}</p>
        {changed && (
          <a className="changed-pill" href="#/changelog">
            <Icon name="sparkle" size={12} />
            {changed.date} v{changed.version}에 바뀜 · 이미 추가했다면 다시 추가하면 반영돼요
          </a>
        )}
        <DesignPicker note />
      </PageHead>

      <PreviewCode example={doc.examples[0]} hero />
      <InstallBox names={[doc.name]} />

      <Section id="examples" title="예시">
        {doc.examples.map((example) => (
          <Sub key={example.id} id={example.id} title={example.title}>
            {example.description && <p>{example.description}</p>}
            <PreviewCode example={example} />
          </Sub>
        ))}
      </Section>

      <Section id="props" title="Props">
        <p>컴포넌트가 정한 props 입니다. 표에 없는 것은 ‘그 밖의 props’의 요소 속성으로 그대로 받습니다.</p>
        {groups.map((group) => {
          const rows = doc.props.filter((p) => (p.component ?? doc.en) === group);
          const own = rows.filter((p) => !p.name.startsWith("..."));
          const rest = rows.find((p) => p.name.startsWith("..."));
          return (
            <Sub key={group} id={`props-${group}`} title={group} mono>
              {own.length > 0 && (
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
                    {own.map((p) => (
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
              )}
              {rest && (
                <p className="rest-props">
                  그 밖의 props: <code>{rest.type}</code> — {rest.description}
                </p>
              )}
            </Sub>
          );
        })}
      </Section>
    </>
  );
}

/* ───────── 변경 이력 ───────── */

export function Changelog() {
  return (
    <>
      <PageHead section={CHANGELOG} title="UI kit 변경">
        <p className="lead">
          프로젝트에 영향이 있는 변경입니다. ‘다시 추가’에 적힌 항목을 <code>--overwrite</code> 로 다시 추가하면
          반영됩니다. 프로젝트를 새 판으로 올리는 법은 <a href="#/update">업데이트 · 문제 해결</a>에 있습니다.
        </p>
      </PageHead>
      <div className="timeline">
        {CHANGES.map((change) => (
          <section key={change.version} className="timeline-entry">
            <h2 id={`v${change.version.replaceAll(".", "-")}`}>{change.date}</h2>
            <div className="timeline-meta">
              <span className="muted">키트 판</span>
              <Badge variant="secondary" className="mono">
                v{change.version}
              </Badge>
            </div>
            <ul>
              {change.items.map((item) => (
                <li key={item.text}>
                  {item.breaking && <Badge variant="destructive">기존 화면이 바뀜</Badge>} {item.text}
                  {item.readd && (
                    <div className="readd">
                      <span className="muted">다시 추가</span>
                      {item.readd.map((name) => (
                        <a key={name} href={name === "lumen-styles" ? "#/tokens" : `#/c/${name}`}>
                          <Badge variant="outline" className="mono">
                            @lumen/{name}
                          </Badge>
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
          </section>
        ))}
      </div>
    </>
  );
}

export function NotFound() {
  return (
    <PageHead section={START} title="없는 페이지">
      <p className="lead">주소가 바뀌었거나 없는 페이지입니다.</p>
      <div>
        <Button onClick={() => go("")}>첫 화면으로</Button>
      </div>
    </PageHead>
  );
}
