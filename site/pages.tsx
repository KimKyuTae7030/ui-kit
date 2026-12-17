import RULES from "../ai/rules.md?raw";
import SKILL from "../ai/SKILL.md?raw";
import LINT_TEST from "../lint/eslint.lumen.test.mjs?raw";

import { type CSSProperties, useEffect, useRef, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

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
} from "./kit";
import { Anatomy } from "./anatomy";
import { Markdown } from "./md";
import {
  CodeBlock,
  CopyButton,
  DesignSwitch,
  Dial,
  go,
  Icon,
  lookOf,
  PageHead,
  Section,
  Sub,
  usePrefs,
} from "./ui";

const section = (id: string) => SECTIONS.find((s) => s.id === id)!;
const START = section("start");
const FOUNDATIONS = section("foundations");
const COMPONENTS_SECTION = section("components");
const CHANGELOG = section("changelog");
const STORY = section("story");

/* ───────── 시작하기 ───────── */

export function Intro() {
  return (
    <>
      <PageHead section={START} title="소개">
        <p className="lead">
          Lumen UI는 컴포넌트와 토큰, 화면 규칙을 한 저장소에서 배포하는 UI 키트입니다. 팀원은 shadcn 레지스트리로 소스
          파일을 받고, AI는 Claude Code 스킬로 같은 규칙을 읽습니다. 누가 짜도 같은 화면이 나오게 하는 것이 목표입니다.
        </p>
      </PageHead>
      <Section id="parts" title="세 부분">
        <dl className="parts">
          <dt>키트</dt>
          <dd>
            컴포넌트 {COMPONENTS.length}개와 토큰. props는 shadcn과 같고, 모양은 <code>lumen.css</code> 하나가 정합니다.
            디자인은 바탕 값 세 개(색상 · 진하기 · 둥글기)로 바꿉니다.
          </dd>
          <dt>AI 안내</dt>
          <dd>
            Claude Code 스킬. 부품 찾기와 고르기, 추가 명령, 화면 규칙, 끝내기 전 확인을 적었습니다.{" "}
            <a href="#/ai">AI로 시작</a>
          </dd>
          <dt>검사</dt>
          <dd>
            색 · 글자 크기를 토큰 밖에서 쓰면 lint가 막고, 모양이 달라지면 화면 비교({SHOTS}장)가 배포를 멈춥니다.
          </dd>
        </dl>
      </Section>
      <Section id="flow" title="만드는 흐름">
        <ol className="flow">
          <li>
            <b>토큰 · 컴포넌트 CSS</b> <code>src/styles/lumen.css</code>
          </li>
          <li>
            <b>컴포넌트</b> <code>src/components/ui/*.tsx</code> — shadcn props에 클래스만 붙임
          </li>
          <li>
            <b>레지스트리</b> <code>registry.json</code> → <code>shadcn build</code> → <code>/r/*.json</code>
          </li>
          <li>
            <b>AI 안내 · lint</b> <code>ai/*.md</code> · <code>lint/eslint.lumen.mjs</code> — 레지스트리 항목으로 함께 배포
          </li>
          <li>
            <b>검사 · 배포</b> 타입 검사, lint 규칙 테스트, 화면 비교를 통과하면 GitHub Pages
          </li>
        </ol>
      </Section>
    </>
  );
}

export function AiStart() {
  return (
    <>
      <PageHead section={START} title="AI로 시작">
        <p className="lead">
          Claude Code가 이 키트를 알고 화면을 짜도록 스킬과 lint 규칙을 넣습니다. 팀원이 짜든 AI가 짜든 같은 규칙을
          지킵니다.
        </p>
      </PageHead>
      <Section id="before" title="먼저">
        <p>
          <a href="#/install">직접 시작</a>의 1단계(레지스트리 등록)를 합니다. AI도 같은 레지스트리에서 부품을 받습니다.
        </p>
      </Section>
      <Section id="skill" title="1. 스킬 받기">
        <CodeBlock label="터미널" code="npx shadcn@latest add @lumen/ai-guide" />
        <p>이 파일들이 들어옵니다.</p>
        <ul className="md-list">
          <li>
            <code>.claude/skills/lumen-ui/SKILL.md</code> — 순서, 비슷한 것 중에서 고르기, 확인할 것
          </li>
          <li>
            <code>.claude/skills/lumen-ui/rules.md</code> — <a href="#/rules">화면 규칙</a> 전체 (이 사이트와 같은 파일)
          </li>
          <li>
            <code>.claude/skills/lumen-ui/components.md</code> — 컴포넌트 목록과 쓰임 (레지스트리에서 만듦)
          </li>
          <li>
            <code>eslint.lumen.mjs</code> — lint 규칙 <code>lumen/no-raw-style</code>
          </li>
        </ul>
      </Section>
      <Section id="claude-md" title="2. CLAUDE.md 에 한 줄">
        <CodeBlock label="CLAUDE.md" code="UI 는 .claude/skills/lumen-ui 스킬을 따른다." />
      </Section>
      <Section id="lint" title="3. lint 연결">
        <CodeBlock
          label="eslint.config.mjs"
          code={`import lumen from "./eslint.lumen.mjs";\n\nexport default [\n  ...lumen,\n  // 프로젝트의 다른 설정\n];`}
        />
        <p>기존 화면이 걸리면 규칙을 끄지 말고, 지금 있는 오류를 기록해 두고 새 코드부터 지키게 합니다.</p>
      </Section>
      <Section id="mcp" title="4. 레지스트리 MCP (선택)">
        <p>AI가 레지스트리를 직접 검색하고 예시를 읽게 합니다.</p>
        <CodeBlock label="터미널" code="npx shadcn@latest mcp init --client claude" />
      </Section>
      <Section id="ask" title="이렇게 부탁하세요">
        <ul className="md-list">
          <li>“팀 알림 설정 화면 만들어 줘. 켜면 바로 반영되게.”</li>
          <li>“이 목록이 비었을 때 화면을 키트 규칙대로 채워 줘.”</li>
          <li>“이 화면을 키트 컴포넌트로 바꾸고 lint 까지 통과시켜 줘.”</li>
        </ul>
      </Section>
      <Section id="skill-file" title="스킬 내용">
        <p>AI가 읽는 SKILL.md 그대로입니다.</p>
        <div className="md-frame">
          <Markdown source={SKILL} />
        </div>
      </Section>
    </>
  );
}

export function Install() {
  return (
    <>
      <PageHead section={START} title="직접 시작">
        <p className="lead">shadcn이 설정된 React 프로젝트라면 세 단계로 씁니다.</p>
      </PageHead>
      <Section id="registry" title="1. 레지스트리 등록">
        <p>
          <code>components.json</code> 에 한 번 더합니다.
        </p>
        <CodeBlock label="components.json" code={JSON.stringify({ registries: { "@lumen": REGISTRY_URL } }, null, 2)} />
      </Section>
      <Section id="add" title="2. 컴포넌트 추가">
        <p>스타일과 utils가 함께 들어옵니다.</p>
        <CodeBlock label="터미널" code="npx shadcn@latest add @lumen/button @lumen/card" />
      </Section>
      <Section id="css" title="3. 스타일 연결">
        <p>처음 한 번, 전역 CSS에 한 줄을 더합니다. 경로는 전역 CSS 파일 위치 기준입니다.</p>
        <CodeBlock label="src/index.css" code={'@import "./styles/lumen.css";'} />
        <CodeBlock label="src/app/globals.css (Next.js)" code={'@import "../styles/lumen.css";'} />
      </Section>
      <Section id="design" title="디자인과 다크">
        <p>
          html에 <code>data-design</code> 과 <code>dark</code> 클래스를 둡니다. 우리 팀 값은{" "}
          <a href="#/design">디자인 · 테마</a>의 다이얼로 맞춰 복사합니다.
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
          덮어쓰니, 프로젝트에서 고친 파일이면 먼저 git으로 견주어 보세요.
        </p>
        <CodeBlock label="터미널" code="npx shadcn@latest add @lumen/lumen-styles --overwrite" />
      </Section>
      <Section id="troubleshooting" title="문제 해결">
        <div className="faq">
          {[
            ["모양이 하나도 안 입혀져요", "전역 CSS에 lumen.css @import 가 있는지 보세요. 경로는 전역 CSS 파일 위치 기준입니다."],
            ["@/lib/utils 를 못 찾아요", "tsconfig 의 paths 에 \"@/*\": [\"./src/*\"] 가 있어야 합니다. shadcn init 이 만든 설정 그대로면 됩니다."],
            ["className 으로 준 Tailwind 유틸리티가 안 먹어요", "lumen.css 의 컴포넌트 규칙은 @layer components 안에 있어 유틸리티가 이깁니다. @import 가 Tailwind 보다 뒤에 있는지 보세요."],
            ["AI가 키트를 안 써요", "CLAUDE.md 에 스킬을 따르라는 한 줄이 있는지, .claude/skills/lumen-ui/SKILL.md 가 있는지 보세요."],
            ["lint 가 기존 화면에서 많이 걸려요", "규칙을 끄지 말고 지금 있는 오류를 기록해 두세요. 새 코드부터 지키게 됩니다."],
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
        <p className="lead">없는 컴포넌트나 고칠 점은 GitHub 이슈로 남겨 주세요.</p>
      </PageHead>
      <Section id="how" title="남기는 법">
        <ol className="flow">
          <li>
            <b>무엇을</b> 쓰고 싶은 화면이나 동작을 적습니다. 비슷한 컴포넌트가 있으면 함께 적습니다.
          </li>
          <li>
            <b>왜</b> 지금 있는 것으로 안 되는 까닭을 적습니다.
          </li>
          <li>
            <b>받으면</b> 레지스트리와 문서 예시, 화면 비교까지 함께 더하고 변경 이력에 적습니다.
          </li>
        </ol>
        <Button onClick={() => open(ISSUES_URL)}>
          이슈 남기기 <Icon name="external" />
        </Button>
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
  const { setLook } = usePrefs();
  return (
    <>
      <PageHead section={FOUNDATIONS} title="디자인 · 테마">
        <p className="lead">
          디자인은 바탕 값 세 개(색상 · 진하기 · 둥글기)입니다. 나머지 색은 모두 이 셋에서 계산되니, 셋만 바꾸면 모든
          컴포넌트가 따라옵니다.
        </p>
      </PageHead>
      <Section id="dial" title="다이얼로 맞추기">
        <div className="dial-panel">
          <Dial />
          <div className="dial-preview">
            <DesignSample />
          </div>
        </div>
        <p>맞춘 값을 복사해 lumen.css 다음에 두고, html에 data-design="mine" 을 붙이면 우리 팀 디자인이 됩니다.</p>
      </Section>
      <Section id="presets" title="미리 맞춘 디자인">
        <div className="design-cards">
          {(Object.keys(DESIGNS) as Design[]).map((id) => (
            <div key={id} className="design-card">
              <div data-design={id} className="design-preview">
                <DesignSample />
              </div>
              <b>{DESIGNS[id].label}</b>
              <p>{DESIGNS[id].description}</p>
              <code>
                {DESIGNS[id].hue} · {DESIGNS[id].chroma} · {DESIGNS[id].radius}px
              </code>
              <Button variant="outline" size="sm" onClick={() => setLook(lookOf(id))}>
                이 디자인으로 보기
              </Button>
            </div>
          ))}
        </div>
        <p>
          html에 두면 앱 전체, 아무 요소에 두면 그 안만 바뀝니다. 색 토큰을 <code>[data-design]</code> 마다 다시
          계산하기 때문입니다. 위 카드 셋은 각자 자기 디자인으로 그려졌고, 이 사이트는 고른 디자인을 html에 둡니다.
        </p>
      </Section>
      <Section id="theme" title="테마">
        <p>
          html에 <code>dark</code> 클래스를 두면 어두운 화면입니다. 디자인과 따로 고릅니다.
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
  const { look, dark } = usePrefs();
  const ref = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  // 고른 디자인 · 테마에서 토큰이 실제로 무슨 값인지 읽는다 — html 의 dark 클래스가 붙은 다음 프레임에
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const style = getComputedStyle(ref.current!);
      setValues(Object.fromEntries(ALL_TOKENS.map(([n]) => [n, style.getPropertyValue(n).trim()])));
    });
    return () => cancelAnimationFrame(id);
  }, [look, dark]);
  return (
    <>
      <PageHead section={FOUNDATIONS} title="토큰">
        <p className="lead">
          모든 컴포넌트는 토큰(<code>--lm-*</code>)만 씁니다. 디자인을 고르면 아래 견본과 표가 그 디자인의 값으로
          바뀝니다. 견본을 누르면 토큰 이름이 복사됩니다.
        </p>
        <DesignSwitch />
      </PageHead>
      <div ref={ref}>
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
        <Section id="type" title="글자 단계">
          <div className="type-scale">
            {TEXT_TOKENS.map(([name, size, use]) => (
              <div key={name}>
                <span style={{ fontSize: `var(${name})` }}>가나다 Aa</span>
                <code>{name}</code>
                <small>
                  {size}, {use}
                </small>
              </div>
            ))}
          </div>
        </Section>
        <Section id="shape" title="둥글기와 그림자">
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
            code={`.my-panel {\n  background: var(--lm-surface);\n  border: 1px solid var(--lm-border);\n  border-radius: var(--lm-radius);\n  color: var(--lm-fg);\n  font-size: var(--lm-text-md);\n}`}
          />
        </Section>
        <Section id="table" title="지금 값">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>토큰</TableHead>
                <TableHead>쓰임</TableHead>
                <TableHead>값</TableHead>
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

export function Rules() {
  return (
    <>
      <PageHead section={FOUNDATIONS} title="화면 규칙">
        <p className="lead">
          사람과 AI가 같은 규칙으로 화면을 짭니다. 이 글은 AI 안내 스킬에 들어가는 <code>rules.md</code> 와 같은
          파일입니다. <Badge variant="outline">lint</Badge> 가 붙은 규칙은 검사가 막습니다.
        </p>
      </PageHead>
      <Markdown source={RULES.replace(/^# .+\n+.+\n/, "")} />
    </>
  );
}

/* ───────── 컴포넌트 ───────── */

export function ComponentsIndex() {
  return (
    <>
      <PageHead section={COMPONENTS_SECTION} title={`컴포넌트 ${COMPONENTS.length}개`}>
        <p className="lead">모두 shadcn과 같은 props로 씁니다. 카드를 누르면 예시와 코드, Props를 봅니다.</p>
        <DesignSwitch />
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

function Stage({ example, hero }: { example: Example; hero?: boolean }) {
  const Demo = example.Demo;
  return (
    <div className={hero ? "stage stage--hero" : "stage"} data-example={hero ? undefined : example.id}>
      <Demo />
    </div>
  );
}

function PreviewCode({ example, hero }: { example: Example; hero?: boolean }) {
  const [view, setView] = useState("preview");
  const Demo = example.Demo;
  return (
    <div className="preview-code">
      <ToggleGroup type="single" value={view} onValueChange={setView} aria-label={`${example.title} 보기`}>
        <ToggleGroupItem value="preview">미리보기</ToggleGroupItem>
        {hero && <ToggleGroupItem value="measure">치수</ToggleGroupItem>}
        <ToggleGroupItem value="code">코드</ToggleGroupItem>
      </ToggleGroup>
      {view === "preview" && <Stage example={example} hero={hero} />}
      {view === "measure" && (
        // 화면에 있는 첫 부품을 실제로 재서 그린다
        <Anatomy className="stage stage--hero stage--measure">
          <Demo />
        </Anatomy>
      )}
      {view === "code" && <CodeBlock label="tsx" code={example.code} />}
    </div>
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
        <div className="head-row">
          <DesignSwitch />
          {changed && (
            <a className="changed" href="#/changelog">
              {changed.version} 에서 바뀜
            </a>
          )}
        </div>
      </PageHead>

      <PreviewCode example={doc.examples[0]} hero />
      <CodeBlock label="프로젝트에 추가" code={`npx shadcn@latest add @lumen/${doc.name}`} />

      <Section id="examples" title="예시">
        {doc.examples.map((example) => (
          <Sub key={example.id} id={example.id} title={example.title}>
            {example.description && <p>{example.description}</p>}
            <PreviewCode example={example} />
          </Sub>
        ))}
      </Section>

      <Section id="props" title="Props">
        <p>컴포넌트가 정한 props입니다. 표에 없는 것은 ‘그 밖의 props’의 요소 속성으로 그대로 받습니다.</p>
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
                        <TableCell className="mono small">{p.default || "없음"}</TableCell>
                        <TableCell>{p.description}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
              {rest && (
                <p className="rest-props">
                  그 밖의 props: <code>{rest.type}</code>. {rest.description}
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
      <PageHead section={CHANGELOG} title="변경 이력">
        <p className="lead">
          프로젝트에 영향이 있는 변경입니다. ‘다시 추가’에 적힌 항목을 <code>--overwrite</code> 로 다시 추가하면
          반영됩니다. 올리는 법은 <a href="#/update">업데이트 · 문제 해결</a>에 있습니다.
        </p>
      </PageHead>
      <div className="timeline">
        {CHANGES.map((change) => (
          <section key={change.version} className="timeline-entry">
            <h2 id={`v${change.version.replaceAll(".", "-")}`}>
              {change.version} <small>{change.date}</small>
            </h2>
            <ul>
              {change.items.map((item) => (
                <li key={item.text}>
                  {item.breaking && <Badge variant="destructive">기존 화면이 바뀜</Badge>} {item.text}
                  {item.readd && (
                    <div className="readd">
                      <span>다시 추가</span>
                      {item.readd.map((n) => (
                        <a key={n} href={n === "lumen-styles" ? "#/tokens" : n === "ai-guide" || n === "eslint" ? "#/ai" : `#/c/${n}`}>
                          <code>@lumen/{n}</code>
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

/* ───────── 만든 과정 — 처음 보는 분 · 채용 담당자를 위한 한 장 ───────── */

const FILE = (path: string) => `${REPO_URL}/blob/main/${path}`;
// 실제 테스트 파일에서 센다 — 허용할 것(백틱 줄) + 막을 것({ code: 줄)
const LINT_CASES = (LINT_TEST.match(/^ {4}(?:`|\{ code:)/gm) ?? []).length;

function Proof({ on, links }: { on: string; links: [string, string][] }) {
  return (
    <div className="proof">
      <small>{on}</small>
      {links.map(([label, href]) => (
        <a key={label} href={href}>
          {label}
        </a>
      ))}
    </div>
  );
}

export function Story() {
  return (
    <>
      <PageHead section={STORY} title="만든 과정" />
      <dl className="parts story-intro">
        <dt>회사에서 한 일</dt>
        <dd>
          제품 4개가 함께 쓰는 UI 키트를 2개월 동안 만들었습니다. 개발은 혼자 맡아, 기획 목업을 컴포넌트와 레지스트리로
          옮기고 자동 검사와 AI 안내까지 만들었습니다.
        </dd>
        <dt>이 사이트</dt>
        <dd>
          그 코드는 회사 것이라 공개할 수 없어서, 같은 구조를 처음부터 다시 만든 것입니다. 회사 코드와 디자인은 들어
          있지 않습니다.
        </dd>
      </dl>

      <Section id="map" title="한 장으로 보는 구조">
        <div className="flow-map">
          <div className="flow-node">
            토큰과 CSS<code>lumen.css</code>
          </div>
          <i />
          <div className="flow-node">
            컴포넌트 {COMPONENTS.length}개<code>shadcn props</code>
          </div>
          <i />
          <div className="flow-node">
            레지스트리<code>registry.json</code>
          </div>
          <i />
          <div className="flow-pair">
            <div className="flow-node">
              팀원<code>shadcn add</code>
            </div>
            <div className="flow-node">
              AI<code>스킬 · rules.md</code>
            </div>
          </div>
          <i />
          <div className="flow-node flow-node--end">
            같은 화면<code>lint · 화면 비교</code>
          </div>
        </div>
        <p>
          모양은 CSS 한 파일이 정하고, 컴포넌트는 레지스트리로 나갑니다. 팀원은 명령으로 받고 AI는 스킬로 읽지만, 둘 다
          같은 규칙 파일을 보고 같은 검사를 통과해야 합니다.
        </p>
      </Section>

      <Section id="problems" title="문제, 한 일, 확인">
        <div className="evidence">
          <div className="evidence__head">
            <span>문제</span>
            <span>한 일</span>
            <span>눌러서 확인</span>
          </div>
          <div>
            <p>제품마다 같은 부품을 따로 만들어 모양과 동작이 조금씩 달랐습니다.</p>
            <p>한 저장소에서 레지스트리로 배포합니다. 색은 값 세 개(색상 · 진하기 · 둥글기)에서 계산해 디자인을 값으로 바꿉니다.</p>
            <div>
              <Proof on="화면에서" links={[["첫 화면에서 바퀴 돌리기", "#/"]]} />
              <Proof on="코드에서" links={[["registry.json", FILE("registry.json")], ["lumen.css", FILE("src/styles/lumen.css")]]} />
            </div>
          </div>
          <div>
            <p>AI로 화면을 짜는 일이 늘었지만, AI는 팀의 부품과 규칙을 몰라 임의의 색과 크기를 썼습니다.</p>
            <p>Claude Code 스킬을 배포하고, 사람과 AI가 같은 규칙 파일을 보게 했습니다. 토큰 밖의 색과 글자 크기는 직접 만든 lint 규칙이 막습니다.</p>
            <div>
              <Proof on="화면에서" links={[["AI로 시작", "#/ai"], ["화면 규칙", "#/rules"]]} />
              <Proof on="코드에서" links={[["ai/SKILL.md", FILE("ai/SKILL.md")], [`lint 테스트 ${LINT_CASES}건`, FILE("lint/eslint.lumen.test.mjs")]]} />
            </div>
          </div>
          <div>
            <p>디자인을 바꾸면 무엇이 깨졌는지 사람이 눈으로 찾아야 했습니다.</p>
            <p>모든 예시를 디자인 {Object.keys(DESIGNS).length}종과 밝은 · 어두운 테마로 찍어 견줍니다. 하나라도 달라지면 배포가 멈춥니다.</p>
            <div>
              <Proof
                on="코드에서"
                links={[
                  [`기준 그림 ${SHOTS}장`, `${REPO_URL}/tree/main/tests/visual.spec.ts-snapshots`],
                  ["CI 실행 기록", `${REPO_URL}/actions`],
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section id="decisions" title="결정 기록">
        <div className="decisions">
          {[
            {
              title: "브라우저 기본 요소 위에 짓기",
              drop: "동작 라이브러리로 전부 감싸기",
              why: "대화상자는 dialog, 접기는 details, 라디오 · 슬라이더는 input. 키보드 · 포커스 · 폼 동작을 다시 만들지 않습니다.",
              result: `컴포넌트 ${COMPONENTS.length}개의 런타임 의존성이 둘(clsx, tailwind-merge)뿐입니다.`,
            },
            {
              title: "치수선은 그리지 않고 잰다",
              drop: "미리 그려 둔 그림",
              why: "그림은 코드가 바뀌면 틀립니다. 화면의 실제 부품을 재고, 색은 토큰마다 실제 색을 계산해 견줍니다.",
              result: "다이얼을 돌리면 도면의 값이 따라 바뀝니다.",
            },
            {
              title: "기준 그림은 CI와 같은 환경에서",
              drop: "내 컴퓨터에서 찍기",
              why: "글꼴과 운영체제가 다르면 같은 화면도 다르게 찍힙니다. CI와 같은 도커 이미지에서 만듭니다.",
              result: "다시 만들 때마다 두 번 돌려 흔들리지 않는지 확인합니다.",
            },
          ].map((d) => (
            <div key={d.title}>
              <h3>{d.title}</h3>
              <dl>
                <dt>버린 것</dt>
                <dd>{d.drop}</dd>
                <dt>이유</dt>
                <dd>{d.why}</dd>
                <dt>결과</dt>
                <dd>{d.result}</dd>
              </dl>
            </div>
          ))}
        </div>
      </Section>

      <Section id="fixes" title="틀렸던 것과 고친 것">
        <div className="fixes">
          <div className="fixes__head">
            <span>무슨 일</span>
            <span>어떻게 알았나</span>
            <span>고친 것</span>
          </div>
          {[
            ["lint 규칙이 너비 값까지 막았습니다.", "규칙을 쓰자마자 돌린 테스트가 실패했습니다.", "색 · 글자 크기 · 둥글기만 막도록 좁혔습니다. 이 저장소에 걸자 예시 코드 한 곳을 바로 잡아냈습니다."],
            ["사이트가 통째로 하얗게 떴습니다.", "배포 전에 화면을 열어 확인하다 찾았습니다.", "예시 코드를 뽑는 부분이 여러 줄 import 를 못 읽던 것이라, 읽게 고쳤습니다."],
            ["쇼케이스 오른쪽이 비어 보였습니다.", "틀과 내용의 너비를 재서 견주었습니다.", "새 클래스 이름이 기존 것과 겹쳐 스타일이 섞인 것이라, 이름을 바꿨습니다."],
          ].map(([what, how, fix]) => (
            <div key={what}>
              <p>{what}</p>
              <p>{how}</p>
              <p>{fix}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="with-ai" title="AI와 일한 방식">
        <p>
          이 공개판은 Claude Code와 함께 하루 동안 만들었습니다. 무엇을 만들지와 방향은 제가 정했고(구조와 디자인 방향을
          여러 번 바꿨습니다), 구현은 AI와 나눠 했습니다. 저는 결과를 보고 틀린 곳을 짚었습니다.
        </p>
        <p>
          구조는 회사에서 직접 만든 키트의 것을 따랐습니다. 이 키트가 풀려는 문제, 곧 AI가 팀의 규칙대로 화면을 짜게 하는
          일을 그대로 겪으며 만든 셈입니다.
        </p>
      </Section>

      <Section id="contact" title="기술과 연락">
        <p>React 19, TypeScript, Vite, shadcn registry, ESLint(직접 만든 규칙), Playwright, GitHub Actions, GitHub Pages</p>
        <p className="contact">
          <a className="quiet-link" href={REPO_URL}>
            GitHub 저장소
          </a>
          <a className="quiet-link" href={`${REPO_URL}/commits/main`}>
            커밋 기록
          </a>
        </p>
      </Section>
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
