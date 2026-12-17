// 첫 화면 — 한 문장과 ‘두 길, 한 화면’ 그림 · 회사 일과 이 사이트의 관계 · 부품 이름표가 붙은 쇼케이스 · AI가 키트대로 짜는 과정 · 팀이 같은 규칙을 지키는 방법 · 시작하기
import SKILL from "../ai/SKILL.md?raw";
import LINT from "../lint/eslint.lumen.mjs?raw";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import { Parts } from "./anatomy";
import { ABOUT, CATEGORIES, COMPONENTS, DESIGNS, REPO_URL, SHOTS } from "./kit";
import { Showcase } from "./showcase";
import { CodeBlock, DocFooter, go, LookBar, ResultCard } from "./ui";

// 보이는 글은 실제 파일에서 꺼낸다 — 스킬 고르기 표의 한 줄, lint 규칙의 실제 메시지
const SKILL_LINES = SKILL.split("\n").filter((line) => line.startsWith("| 하고 싶은 것") || line.includes("켜면 바로 반영"));
const LINT_MESSAGE = LINT.match(/color: "(.+?)"/)![1].replace("{{value}}", "#e11d48");

// 두 길, 한 화면 — 팀원의 코드와 AI에게 한 부탁이 같은 화면 하나로 모인다 (제목을 그대로 그린 그림)
function TwoPaths() {
  return (
    <figure className="two-paths">
      <div className="path">
        <small>팀원이 짤 때</small>
        <pre>
          {`$ npx shadcn@latest add \\
    @lumen/switch
<Label>
  새 작업이 배정되면
  <Switch defaultChecked />
</Label>`}
        </pre>
      </div>
      <div className="path">
        <small>AI가 짤 때</small>
        <div className="bubble">팀 알림 설정 화면 만들어 줘</div>
        <ul>
          <li>스킬에서 Switch 를 고름</li>
          <li>레지스트리에서 추가</li>
          <li>lint 통과</li>
        </ul>
      </div>
      <svg className="path-join" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
        <path d="M25 0V16H75V0M50 16V36" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="path-result">
        <span className="path-result__tag">같은 화면</span>
        <ResultCard />
      </div>
      <figcaption>
        <LookBar />
        <p className="caption">색과 둥글기를 바꾸면 이 화면과 페이지 전체가 함께 바뀝니다.</p>
      </figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>
          누가 짜도
          <br />
          같은 화면이 나오게
        </h1>
        <p className="hero-lead">
          Lumen UI는 화면의 치수를 토큰으로 정해 두는 UI 키트입니다. 팀원은 레지스트리로 받고, AI는 스킬로 읽어서 같은
          치수로 화면을 짭니다.
        </p>
        <div className="hero-actions">
          <Button size="lg" onClick={() => go("story")}>
            만든 과정 보기
          </Button>
          <Button size="lg" variant="outline" onClick={() => go("components")}>
            컴포넌트 보기
          </Button>
          <a className="quiet-link" href="#/start">
            AI로 시작
          </a>
        </div>
      </div>
      <TwoPaths />
    </section>
  );
}

// 누가 · 무엇을 — 회사에서 한 일을 다시 만든 것이 이 사이트라는 관계를 두 칸과 화살표로
function Who() {
  return (
    <section className="who">
      <div className="who-node">
        <small>회사에서 한 일</small>
        <b>여러 제품이 함께 쓰는 UI 키트</b>
        <ul>
          {ABOUT.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
      <div className="who-arrow">
        <span>다시 만듦</span>
      </div>
      <div className="who-node who-node--end">
        <small>이 사이트</small>
        <b>같은 구조의 공개판</b>
        <ul>
          <li>회사 코드와 디자인 없음</li>
        </ul>
      </div>
      <Button variant="outline" onClick={() => go("story")}>
        만든 과정
      </Button>
    </section>
  );
}

function ShowcaseStage() {
  const [tags, setTags] = useState(true);
  return (
    <section className="showcase-stage">
      <div className="showcase-frame">
        <Parts show={tags}>
          <Showcase />
        </Parts>
      </div>
      <div className="showcase-foot">
        <p className="caption">그림이 아니라 실제 키트 부품입니다. 이름표를 누르면 그 부품의 문서로 갑니다.</p>
        <Label>
          <Switch checked={tags} onCheckedChange={setTags} />
          부품 이름표
        </Label>
      </div>
    </section>
  );
}

function AiFlow() {
  return (
    <section className="block">
      <header className="block-head">
        <h2>AI가 키트대로 짭니다</h2>
        <p>
          Claude Code에 스킬을 넣으면, 화면을 짜기 전에 키트에서 부품을 찾고 화면 규칙을 지킵니다. 실제 파일과 실제
          검사로 이렇게 흘러갑니다.
        </p>
      </header>
      <ol className="steps">
        <li>
          <div className="step-text">
            <h3>말로 부탁합니다</h3>
            <p>평소처럼 요청합니다. 어떤 부품을 쓸지는 적지 않아도 됩니다.</p>
          </div>
          <div className="step-art">
            <div className="bubble">팀 알림 설정 화면 만들어 줘. 켜면 바로 반영되게.</div>
          </div>
        </li>
        <li>
          <div className="step-text">
            <h3>스킬에서 부품을 고릅니다</h3>
            <p>
              <code>.claude/skills/lumen-ui/SKILL.md</code> 의 고르기 표에서 ‘바로 반영되는 설정은 Switch’를 찾습니다.
            </p>
          </div>
          <pre className="step-art">{SKILL_LINES.join("\n")}</pre>
        </li>
        <li>
          <div className="step-text">
            <h3>레지스트리에서 추가합니다</h3>
            <p>프로젝트에 없는 것만 받습니다. 스타일과 utils는 함께 들어옵니다.</p>
          </div>
          <pre className="step-art">
            {`$ npx shadcn@latest add @lumen/card @lumen/switch @lumen/label
✔ Created 5 files:
  - src/components/ui/card.tsx
  - src/components/ui/switch.tsx
  - src/components/ui/label.tsx
  - src/styles/lumen.css
  - src/lib/utils.ts`}
          </pre>
        </li>
        <li>
          <div className="step-text">
            <h3>규칙 밖은 lint가 막습니다</h3>
            <p>토큰 밖의 색이나 글자 크기를 쓰면 저장하기 전에 걸립니다.</p>
          </div>
          <pre className="step-art lint-art">
            <span className="del">{`- <p style={{ color: "#e11d48" }}>저장하지 못했어요</p>`}</span>
            {"\n"}
            <span className="err">{`  lumen/no-raw-style  ${LINT_MESSAGE}`}</span>
            {"\n"}
            <span className="add">{`+ <p style={{ color: "var(--lm-danger)" }}>저장하지 못했어요</p>`}</span>
          </pre>
        </li>
        <li>
          <div className="step-text">
            <h3>팀원이 짠 것과 같은 화면</h3>
            <p>같은 부품, 같은 치수입니다. 맨 위에서 색상을 바꾸면 이 카드도 함께 바뀝니다.</p>
          </div>
          <div className="step-art step-art--live">
            <ResultCard />
          </div>
        </li>
      </ol>
    </section>
  );
}

function Team() {
  return (
    <section className="block">
      <header className="block-head">
        <h2>팀원도 같은 규칙으로</h2>
        <p>규칙을 문서로만 두지 않고, 받는 방법과 검사 안에 넣었습니다.</p>
      </header>
      <div className="team">
        <div>
          <h3>한 곳에서 고치면 모두 받습니다</h3>
          <p>컴포넌트는 소스 파일로 레지스트리에서 받습니다. 바뀐 것은 변경 이력에 다시 받을 명령과 함께 적습니다.</p>
          <code className="team-code">npx shadcn@latest add @lumen/button --overwrite</code>
          <a className="quiet-link" href="#/changelog">
            변경 이력
          </a>
        </div>
        <div>
          <h3>규칙은 한 파일, 검사는 자동</h3>
          <p>
            화면 규칙은 AI 스킬과 이 사이트가 같은 파일(<code>rules.md</code>)을 봅니다. 색과 글자 크기는 lint가
            막습니다.
          </p>
          <a className="quiet-link" href="#/rules">
            화면 규칙
          </a>
        </div>
        <div>
          <h3>모양이 바뀌면 배포하지 않습니다</h3>
          <p>
            모든 예시를 디자인 {Object.keys(DESIGNS).length}종과 밝은 · 어두운 테마로 찍어 견줍니다. 지금 {SHOTS}장이고,
            하나라도 달라지면 배포가 멈춥니다.
          </p>
          <a className="quiet-link" href={REPO_URL}>
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

function Inventory() {
  return (
    <section className="block">
      <header className="block-head">
        <h2>컴포넌트 {COMPONENTS.length}개</h2>
        <p>모두 shadcn과 같은 props로 씁니다. 이름을 누르면 예시와 코드를 봅니다.</p>
      </header>
      <div className="inventory">
        {CATEGORIES.map((category) => (
          <div key={category}>
            <h3>{category}</h3>
            <ul>
              {COMPONENTS.filter((c) => c.category === category).map((c) => (
                <li key={c.name}>
                  <a href={`#/c/${c.name}`}>{c.title}</a>
                  <span>{c.en}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function StartPaths() {
  return (
    <section className="block start-paths">
      <div>
        <h2>AI로 시작</h2>
        <p>Claude Code가 키트와 화면 규칙을 알게 합니다. lint 규칙이 함께 들어옵니다.</p>
        <CodeBlock label="터미널" code="npx shadcn@latest add @lumen/ai-guide" />
        <a className="quiet-link" href="#/start">
          AI와 함께 시작
        </a>
      </div>
      <div>
        <h2>직접 시작</h2>
        <p>레지스트리를 한 번 등록하고, 필요한 컴포넌트만 받습니다.</p>
        <CodeBlock label="터미널" code="npx shadcn@latest add @lumen/button @lumen/card" />
        <a className="quiet-link" href="#/start/manual">
          직접 시작
        </a>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <div className="home">
      <Hero />
      <Who />
      <ShowcaseStage />
      <AiFlow />
      <Team />
      <Inventory />
      <StartPaths />
      <p className="home-note">
        사내에서 만든 UI 키트의 구조를 개인 포트폴리오용으로 처음부터 다시 구현했습니다. 회사 코드와 디자인은 들어 있지
        않습니다.
      </p>
      <DocFooter />
    </div>
  );
}
