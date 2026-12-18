import EXISTING_APP from "../ai/existing-app.md?raw";
import RULES from "../ai/rules.md?raw";
import SKILL from "../ai/SKILL.md?raw";
import TROUBLE from "../ai/troubleshooting.md?raw";
import LINT_TEST from "../lint/eslint.lumen.test.mjs?raw";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Message, MessageContent } from "@/components/ui/message";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import {
  ABOUT,
  CATEGORIES,
  CHANGES,
  COLOR_TOKENS,
  COMPONENTS,
  componentIn,
  type Design,
  DESIGNS,
  type Doc,
  type Example,
  ISSUES_URL,
  lastChange,
  PICKS,
  REGISTRY_URL,
  REPO_URL,
  SECTIONS,
  SHOTS,
  STUCK,
  TEXT_TOKENS,
} from "./kit";
import { Anatomy } from "./anatomy";
import { inline, Markdown } from "./md";
import {
  CodeBlock,
  ComponentCard,
  CopyButton,
  DesignSwitch,
  Dial,
  go,
  Icon,
  lookOf,
  PageHead,
  ResultCard,
  Section,
  Sub,
  usePrefs,
} from "./ui";

const section = (id: string) => SECTIONS.find((s) => s.id === id)!;
const START = section("start");
const FOUNDATIONS = section("foundations");
const AI = section("ai");
const COMPONENTS_SECTION = section("components");
const CHANGELOG = section("changelog");
const STORY = section("story");

/* ───────── 시작하기 ───────── */

function Step({ id, title, optional, text, children }: { id: string; title: string; optional?: boolean; text: string; children: ReactNode }) {
  return (
    <li className={optional ? "guide__step guide__step--optional" : "guide__step"}>
      <div>
        <div className="guide__title">
          <h3 id={id}>{title}</h3>
          {optional && <small>선택</small>}
        </div>
        <p>{text}</p>
      </div>
      <div className="guide__do">{children}</div>
    </li>
  );
}

function Files({ items }: { items: string[] }) {
  return (
    <div className="files">
      <b>생기는 파일</b>
      {items.map((file) => (
        <code key={file}>{file}</code>
      ))}
    </div>
  );
}

// 한 페이지에서 길을 고른다 — AI와 함께(#/start) · 직접(#/start/manual). 1단계와 마지막 단계는 같다
export function Start({ manual = false }: { manual?: boolean }) {
  return (
    <>
      <PageHead section={START} title="시작하기">
        <p className="lead">shadcn이 설정된 React 프로젝트에서 씁니다. 길을 고르면 아래 단계가 바뀝니다.</p>
        <ToggleGroup
          type="single"
          value={manual ? "manual" : "ai"}
          onValueChange={(value) => go(value === "manual" ? "start/manual" : "start")}
          aria-label="시작하는 길"
        >
          <ToggleGroupItem value="ai">AI와 함께</ToggleGroupItem>
          <ToggleGroupItem value="manual">직접</ToggleGroupItem>
        </ToggleGroup>
      </PageHead>

      <ol className="guide">
        <Step id="registry" title="레지스트리 등록" text="한 번만 합니다. 팀원과 AI가 같은 곳에서 받습니다.">
          <CodeBlock label="components.json" code={JSON.stringify({ registries: { "@lumen": REGISTRY_URL } }, null, 2)} />
        </Step>

        {manual ? (
          <>
            <Step id="add" title="컴포넌트 추가" text="필요한 것만 받습니다. 스타일과 utils가 함께 들어옵니다.">
              <CodeBlock label="터미널" code="npx shadcn@latest add @lumen/button @lumen/card" />
              <Files items={["src/components/ui/button.tsx", "src/components/ui/card.tsx", "src/styles/lumen.css", "src/lib/utils.ts"]} />
            </Step>
            <Step id="css" title="스타일 연결" text="처음 한 번, 전역 CSS에 한 줄을 더합니다. 경로는 전역 CSS 파일 위치 기준입니다.">
              <CodeBlock label="src/index.css" code={'@import "./styles/lumen.css";'} />
              <CodeBlock label="src/app/globals.css (Next.js)" code={'@import "../styles/lumen.css";'} />
            </Step>
            <Step id="check" title="되는지 보기" text="버튼 하나를 넣어 봅니다. 아래처럼 보이면 끝입니다.">
              <CodeBlock label="tsx" code={'import { Button } from "@/components/ui/button";\n\n<Button>저장</Button>'} />
              <div className="guide__result">
                <Button>저장</Button>
              </div>
            </Step>
          </>
        ) : (
          <>
            <Step id="guide" title="AI 안내 받기" text="Claude Code 스킬과 lint 규칙이 함께 들어옵니다.">
              <CodeBlock label="터미널" code="npx shadcn@latest add @lumen/ai-guide" />
              <Files
                items={[
                  ".claude/skills/lumen-ui/SKILL.md",
                  ".claude/skills/lumen-ui/rules.md",
                  ".claude/skills/lumen-ui/components.md",
                  ".claude/skills/lumen-ui/existing-app.md",
                  ".claude/skills/lumen-ui/troubleshooting.md",
                  "eslint.lumen.mjs",
                ]}
              />
            </Step>
            <Step id="connect" title="두 줄 연결" text="AI에게 스킬을 따르라고 알리고, lint 규칙을 켭니다.">
              <CodeBlock label="CLAUDE.md" code="UI 는 .claude/skills/lumen-ui 스킬을 따른다." />
              <CodeBlock
                label="eslint.config.mjs"
                code={`import lumen from "./eslint.lumen.mjs";\n\nexport default [\n  ...lumen,\n  // 프로젝트의 다른 설정\n];`}
              />
            </Step>
            <Step id="ask" title="말로 부탁하기" text="부품 이름은 적지 않아도 됩니다. 스킬이 고르고, 아래처럼 키트 부품으로 짠 화면이 나옵니다.">
              <Message from="user">
                <MessageContent>팀 알림 설정 화면 만들어 줘. 켜면 바로 반영되게.</MessageContent>
              </Message>
              <ResultCard />
              <p className="guide__more">
                이런 부탁도 됩니다. “이 목록이 비었을 때 화면을 키트 규칙대로 채워 줘.” “이 화면을 키트 컴포넌트로 바꾸고 lint 까지
                통과시켜 줘.”
              </p>
            </Step>
            <Step id="mcp" title="AI가 레지스트리를 직접 찾게" optional text="AI가 레지스트리를 검색하고 예시를 읽습니다.">
              <CodeBlock label="터미널" code="npx shadcn@latest mcp init --client claude" />
            </Step>
          </>
        )}

        <Step id="team-design" title="우리 팀 디자인으로" optional text="다이얼에서 맞춘 값을 붙이면 전체가 바뀝니다. 다크는 class 하나입니다.">
          <CodeBlock label="index.html" code={'<html class="dark" data-design="mine">'} />
          <p className="guide__more">
            값은 <a href="#/design">디자인 · 테마</a>의 다이얼에서 맞춰 복사합니다.
          </p>
        </Step>
      </ol>

      <Section id="stuck" title="막히면">
        <Accordion>
          {STUCK.map(([question, answer]) => (
            <AccordionItem key={question}>
              <AccordionTrigger>{inline(question)}</AccordionTrigger>
              <AccordionContent>{inline(answer)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="guide__more">
          AI도 같은 표(<code>troubleshooting.md</code>)를 읽습니다. 이미 화면이 있는 앱에 넣는 중이면 <a href="#/existing-app">기존 앱에 넣기</a>를 보세요.
        </p>
      </Section>

      <Section id="files" title="AI가 읽는 파일">
        <p>
          스킬은 순서와 고르기 표, 확인할 것을 담고 있습니다. 모두 이 사이트의 <a href="#/ai">AI 규칙</a> 구역에서 같은 파일을
          그대로 볼 수 있습니다.
        </p>
        <p className="guide__links">
          <a href={`${REPO_URL}/blob/main/ai/SKILL.md`}>SKILL.md</a>
          <a href={`${REPO_URL}/blob/main/ai/rules.md`}>rules.md</a>
          <a href={`${REPO_URL}/blob/main/ai/existing-app.md`}>existing-app.md</a>
          <a href={`${REPO_URL}/blob/main/ai/troubleshooting.md`}>troubleshooting.md</a>
          <a href={`${REPO_URL}/blob/main/lint/eslint.lumen.mjs`}>eslint.lumen.mjs</a>
        </p>
      </Section>
    </>
  );
}

export function Update() {
  return (
    <>
      <PageHead section={START} title="업데이트">
        <p className="lead">새 판은 변경 이력에 적힌 항목을 다시 추가하면 반영됩니다.</p>
      </PageHead>
      <Section id="update" title="다시 추가하기">
        <p>
          <a href="#/changelog">변경 이력</a>의 ‘다시 추가’ 명령을 복사해 실행합니다. <code>--overwrite</code> 는 묻지 않고
          덮어쓰니, 프로젝트에서 고친 파일이면 먼저 git으로 견주어 보세요.
        </p>
        <CodeBlock label="터미널" code="npx shadcn@latest add @lumen/lumen-styles --overwrite" />
      </Section>
      <Section id="breaking" title="기존 화면이 바뀌는 변경">
        <p>
          변경 이력에 <Badge variant="destructive">기존 화면이 바뀜</Badge> 이 붙은 항목은 받기 전에 영향을 봅니다. 막히면{" "}
          <a href="#/start">시작하기</a>의 ‘막히면’을 보세요.
        </p>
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
      <PageHead section={AI} title="화면 규칙">
        <p className="lead">
          사람과 AI가 같은 규칙으로 화면을 짭니다. 이 글은 AI 안내 스킬에 들어가는 <code>rules.md</code> 와 같은
          파일입니다. <Badge variant="outline">lint</Badge> 가 붙은 규칙은 검사가 막습니다.
        </p>
      </PageHead>
      <Markdown source={RULES.replace(/^# .+\n+.+\n/, "")} />
    </>
  );
}

/* ───────── AI 규칙 ───────── */

// ai/ 의 다른 안내 파일 — 화면 규칙처럼 파일을 그대로 보인다(맨 위 # 제목과 첫 문단은 PageHead 가 대신)
const body = (source: string) => source.replace(/^# .+\n+.+\n/, "");

export function ExistingApp() {
  return (
    <>
      <PageHead section={AI} title="기존 앱에 넣기">
        <p className="lead">
          이미 화면이 있는 앱에 키트를 들일 때입니다. 들여도 지금 화면이 바뀌지 않게 하고, 그다음 부품을 하나씩 바꿉니다. AI 안내
          스킬에 들어가는 <code>existing-app.md</code> 와 같은 파일입니다.
        </p>
      </PageHead>
      <Markdown source={body(EXISTING_APP)} />
    </>
  );
}

export function Troubleshooting() {
  return (
    <>
      <PageHead section={AI} title="막히면">
        <p className="lead">
          설치하고 쓰다가 막히기 쉬운 곳입니다. 시작하기의 ‘막히면’과 AI 안내 스킬의 <code>troubleshooting.md</code> 가 이 표 하나를
          함께 읽습니다.
        </p>
      </PageHead>
      <Markdown source={body(TROUBLE)} />
    </>
  );
}

// ai/SKILL.md 를 ## 마다 나눠 그대로 보인다 — 고르기 표만 찾기 칸과 컴포넌트 링크를 붙여 따로 그린다
const SKILL_SECTIONS = SKILL.split(/\n## /)
  .slice(1)
  .map((part) => {
    const [title, ...body] = part.split("\n");
    return { title: title.trim(), body: body.join("\n") };
  });

// 칸의 첫 영어 낱말이 컴포넌트면 그 문서로 잇는다 — "AlertDialog 와 destructive 동작" → [AlertDialog] 와 destructive 동작
function Linked({ cell }: { cell: string }) {
  return (
    <>
      {cell.split(/(, )/).map((part, i) => {
        const doc = componentIn(part);
        const word = part.match(/^[A-Za-z]+(\(\))?/)?.[0];
        return doc && word ? (
          <span key={i}>
            <a href={`#/c/${doc.name}`}>
              <code>{word}</code>
            </a>
            {part.slice(word.length)}
          </span>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </>
  );
}

function PickTable() {
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const rows = PICKS.filter((p) => {
    const text = [p.want, p.use, p.avoid, p.useDoc?.title, ...p.avoidDocs.map((d) => d.title)].join(" ").toLowerCase();
    return words.every((w) => text.includes(w));
  });
  return (
    <>
      <InputGroup className="pick-search">
        <InputGroupAddon>
          <Icon name="search" />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="하고 싶은 것이나 컴포넌트 — 예: 설정, 스위치"
          aria-label="고르기 표에서 찾기"
        />
      </InputGroup>
      <Table className="pick-full">
        <TableHeader>
          <TableRow>
            <TableHead>하고 싶은 것</TableHead>
            <TableHead>쓸 것</TableHead>
            <TableHead>쓰지 않을 것</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((p) => (
            <TableRow key={p.want}>
              <TableCell>{p.want}</TableCell>
              <TableCell>
                <Linked cell={p.use} />
              </TableCell>
              <TableCell className="pick-full__avoid">
                <Linked cell={p.avoid} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {rows.length === 0 && <p className="pick-empty">맞는 줄이 없습니다.</p>}
    </>
  );
}

export function AiRules() {
  return (
    <>
      <PageHead section={AI} title="AI 규칙">
        <p className="lead">
          AI에게 화면을 맡길 때 키트와 함께 주는 안내입니다. Claude Code 스킬로 설치되어 AI가 읽고, 팀원도 이 페이지에서 같은
          글을 봅니다. 아래는 <code>ai/SKILL.md</code> 를 그대로 보인 것입니다.
        </p>
        <div className="head-row">
          <a className="quiet-link" href="#/start">
            AI와 함께 시작하기
          </a>
          <a className="quiet-link" href={FILE("ai/SKILL.md")}>
            원본 SKILL.md
          </a>
        </div>
      </PageHead>
      {SKILL_SECTIONS.map(({ title, body }) =>
        title.includes("고르기") ? (
          <Section key={title} id="picks" title={title}>
            <p>
              무엇을 만들 때 어떤 부품을 쓰고, 비슷한 것 중 무엇을 쓰지 않을지 {PICKS.length}가지 경우로 정한 표입니다. 컴포넌트
              문서의 ‘언제 쓰나’도 이 표에서 나옵니다.
            </p>
            <Markdown source={body.replace(/^\|.*$/gm, "")} />
            <PickTable />
          </Section>
        ) : (
          <Section key={title} id={title.replace(/\s+/g, "-")} title={title}>
            <Markdown source={body} />
          </Section>
        ),
      )}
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
            {COMPONENTS.filter((c) => c.category === category).map((c) => (
              <ComponentCard key={c.name} doc={c} />
            ))}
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

// 언제 쓰나 — AI 고르기 표(ai/SKILL.md)에서 이 부품을 ‘쓸 것’으로 둔 줄과 ‘쓰지 않을 것’으로 둔 줄. AI가 읽는 표를 사람도 같이 본다
function WhenToUse({ doc }: { doc: Doc }) {
  const use = PICKS.filter((p) => p.useDoc?.name === doc.name);
  const instead = PICKS.filter((p) => p.avoidDocs.some((d) => d.name === doc.name));
  if (!use.length && !instead.length) return null;
  return (
    <Section id="when" title="언제 쓰나">
      <div className="when">
        {use.length > 0 && (
          <div className="when__card when__card--use">
            <p className="when__label">이럴 때 씁니다</p>
            <ul>
              {use.map((p) => (
                <li key={p.want}>
                  {p.want}
                  {p.avoid !== "—" && <small>쓰지 않을 것: {p.avoid}</small>}
                </li>
              ))}
            </ul>
          </div>
        )}
        {instead.length > 0 && (
          <div className="when__card when__card--instead">
            <p className="when__label">이럴 때는 다른 것을 씁니다</p>
            <ul>
              {instead.map((p) => (
                <li key={p.want}>
                  {p.want}
                  <small>
                    대신 <a href={`#/c/${p.useDoc?.name}`}>{p.useDoc?.title ?? p.use}</a>
                  </small>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <p className="when__src">
        AI도 같은 기준으로 고릅니다 — <a href="#/ai">AI 규칙</a>의 고르기 표(<code>ai/SKILL.md</code>)에서 가져왔습니다.
      </p>
    </Section>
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
      <WhenToUse doc={doc} />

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
          반영됩니다. 올리는 법은 <a href="#/update">업데이트</a>에 있습니다.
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
                        <a key={n} href={n === "lumen-styles" ? "#/tokens" : n === "ai-guide" || n === "eslint" ? "#/start" : `#/c/${n}`}>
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

export const FILE = (path: string) => `${REPO_URL}/blob/main/${path}`;
// 실제 테스트 파일에서 센다 — 허용할 것(백틱 줄) + 막을 것({ code: 줄)
export const LINT_CASES = (LINT_TEST.match(/^ {4}(?:`|\{ code:)/gm) ?? []).length;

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
        <dd>{ABOUT.work}</dd>
        <dt>이 사이트</dt>
        <dd>{ABOUT.site}</dd>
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
              <Proof on="화면에서" links={[["첫 화면에서 색상 바꾸기", "#/"], ["버튼의 치수 보기", "#/c/button"]]} />
              <Proof on="코드에서" links={[["registry.json", FILE("registry.json")], ["lumen.css", FILE("src/styles/lumen.css")]]} />
            </div>
          </div>
          <div>
            <p>AI로 화면을 짜는 일이 늘었지만, AI는 팀의 부품과 규칙을 몰라 임의의 색과 크기를 썼습니다.</p>
            <p>Claude Code 스킬을 배포하고, 사람과 AI가 같은 규칙 파일을 보게 했습니다. 토큰 밖의 색과 글자 크기는 직접 만든 lint 규칙이 막습니다.</p>
            <div>
              <Proof on="화면에서" links={[["AI와 함께 시작하기", "#/start"], ["화면 규칙", "#/rules"]]} />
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
              why: "대화상자 · 시트는 dialog, 메뉴 · 선택은 popover 속성, 접기는 details, 라디오 · 슬라이더는 input. 키보드 · 포커스 · 폼 동작을 다시 만들지 않습니다.",
              result: `컴포넌트 ${COMPONENTS.length}개의 런타임 의존성이 둘(clsx, tailwind-merge)뿐입니다.`,
            },
            {
              title: "치수선은 그리지 않고 잰다",
              drop: "미리 그려 둔 그림",
              why: "그림은 코드가 바뀌면 틀립니다. 컴포넌트 페이지의 ‘치수’ 보기는 화면의 실제 부품을 재고, 색은 토큰마다 실제 색을 계산해 견줍니다.",
              result: "디자인을 바꾸면 치수선의 값이 따라 바뀝니다.",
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
            ["바꾸지 않은 쇼케이스가 화면 비교에서 실패했습니다.", "배포 전에 돌린 화면 비교가 막았고, 차이 그림을 보니 글자 가장자리만 달랐습니다.", "위쪽에 더한 글의 높이가 소수점이라 반 픽셀 밀린 것이었습니다. 쇼케이스만 남기고 찍도록 테스트를 고쳤습니다."],
            ["같은 화면이 찍을 때마다 다르게 나왔습니다.", "내 컴퓨터에서 통과한 화면 비교를 CI가 막았습니다. 같은 테스트를 여러 번 돌리니 두 가지 결과가 섞여 나왔습니다.", "배치 값은 매번 같고 그려진 그림만 1픽셀씩 달랐습니다. 첫 화면에 붙어 있는 앱 화면을 붙이지 않고 찍으니 60번 모두 같아서, 테스트를 그렇게 고쳤습니다."],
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
          이 공개판은 Claude Code와 함께 이틀 동안 만들었습니다. 무엇을 만들지와 방향은 제가 정했고(구조와 디자인 방향을
          여러 번 바꿨습니다), 구현은 AI와 나눠 했습니다. 저는 결과를 보고 틀린 곳을 짚었습니다.
        </p>
        <p>
          구조는 회사에서 직접 만든 키트의 것을 따랐습니다. 이 키트가 풀려는 문제, 곧 AI가 팀의 규칙대로 화면을 짜게 하는
          일을 그대로 겪으며 만든 셈입니다.
        </p>
      </Section>

      <Section id="stack" title="기술">
        <p>React 19, TypeScript, Vite, shadcn registry, ESLint(직접 만든 규칙), Playwright, GitHub Actions, GitHub Pages</p>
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
