// 첫 화면 — 왜 만들었나(같은 요청 세 번) → 어떻게 맞췄나(값 · 규칙 · 검사) → 실제로 쓸 수 있나 → 제가 한 일
import { type ReactNode, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { Parts } from "./anatomy";
import { CATEGORIES, COLOR_TOKENS, COMPONENTS, DESIGNS, INSTALL, PICKS, REPO_URL, SHOTS } from "./kit";
import { FILE, LINT_CASES } from "./pages";
import { Showcase } from "./showcase";
import { CodeBlock, DocFooter, go, LookBar } from "./ui";

// ‘03 검사’에서 보이는 그림 — 화면 비교가 실제로 견주는 기준 그림(tests/)에서 예시 넷을 꺼낸다
const BASELINES = import.meta.glob<string>(
  "../tests/visual.spec.ts-snapshots/{button-variants,badge-variants,switch-settings,tabs-basic}-*.png",
  { eager: true, query: "?url", import: "default" },
);
const DESIGN_COUNT = Object.keys(DESIGNS).length;

/* ───────── 1. 왜 — 같은 요청을 세 번 ───────── */

// 규칙 없이 AI에게 세 번 부탁했을 때 — 겪은 일을 예시로 다시 만든 값. 모양은 site.css 의 .try-card--1~3
const TRIES = [
  { label: "첫 번째", note: ["버튼 34px", "#3b82f6", "둥글기 6px"] },
  { label: "두 번째", note: ["버튼 40px", "#2563eb", "둥글기 14px"] },
  { label: "세 번째", note: ["버튼 36px", "#4f46e5", "둥글기 8px"] },
];
const RULED_NOTE = ["Button sm", "--lm-primary", "--lm-radius"];
const SETTINGS = [
  ["새 작업 배정", true],
  ["주간 요약", false],
] as const;

function Tries() {
  const [ruled, setRuled] = useState(false);
  return (
    <figure className="tries" data-ruled={ruled || undefined}>
      <div className="tries__head">
        <span>
          <small>요청</small>팀 알림 설정 화면 만들어 줘
        </span>
        <ToggleGroup type="single" value={ruled ? "rule" : "free"} onValueChange={(v) => setRuled(v === "rule")} aria-label="보기">
          <ToggleGroupItem value="free">규칙 없이</ToggleGroupItem>
          <ToggleGroupItem value="rule">Lumen 규칙으로</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div className="tries__grid">
        {TRIES.map((t, i) => (
          <div key={t.label} className="try">
            <small>{t.label}</small>
            {ruled ? (
              // 규칙으로 — 실제 키트 부품
              <Card className="try-card">
                <CardHeader>
                  <CardTitle>알림</CardTitle>
                </CardHeader>
                <CardContent className="try-card__rows">
                  {SETTINGS.map(([label, on]) => (
                    <Label key={label}>
                      {label}
                      <Switch defaultChecked={on} />
                    </Label>
                  ))}
                </CardContent>
                <CardFooter className="try-card__foot">
                  <Button size="sm">저장</Button>
                </CardFooter>
              </Card>
            ) : (
              // 규칙 없이 — AI가 고른 값 그대로 (그림이라 읽기 프로그램에는 아래 ‘다른 값’만 읽힌다)
              <div className={`try-card try-card--${i + 1}`} aria-hidden="true">
                <b>알림</b>
                {SETTINGS.map(([label, on]) => (
                  <span key={label} className="try-card__row">
                    {label}
                    <i className={on ? "fake-switch fake-switch--on" : "fake-switch"} />
                  </span>
                ))}
                <span className="try-card__foot">
                  <i className="fake-button">저장</i>
                </span>
              </div>
            )}
            <ul className="try-note" aria-label={ruled ? "쓴 것" : "다른 값"}>
              {(ruled ? RULED_NOTE : t.note).map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption>
        {ruled ? (
          <>
            <span>
              세 번 모두 <b>같은 화면</b> — 키트 부품과 토큰만 썼습니다
            </span>
            <span className="tries__check">lint 0 · 화면 비교 통과</span>
          </>
        ) : (
          <>
            <span>
              세 번 모두 <b>다른 화면</b> — 버튼 높이 3가지 · 파랑 3가지 · 둥글기 3가지
            </span>
            <span className="tries__check">검사 없음</span>
          </>
        )}
      </figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>AI가 짤 때마다 조금씩 달라지던 화면을, 팀의 규칙 하나로 맞췄습니다</h1>
        <p className="hero-lead">
          같은 설정 화면을 부탁해도 AI는 버튼 높이와 파랑, 둥글기를 매번 조금씩 다르게 골랐습니다. 그래서 팀의 부품과
          규칙을 AI도 읽을 수 있게 만들고, 규칙에서 벗어나면 배포가 멈추게 했습니다.
        </p>
        <p className="hero-who">
          회사 제품 4개가 쓰는 UI 키트를 혼자 2개월 동안 만들었습니다. 이 사이트는 같은 구조를 회사 코드 없이 다시 만든
          공개판입니다.
        </p>
        <div className="hero-actions">
          <Button onClick={() => go("story")}>만든 과정 읽기</Button>
          <Button variant="outline" onClick={() => go("components")}>
            컴포넌트 {COMPONENTS.length}개
          </Button>
        </div>
      </div>
      <div>
        <Tries />
        <p className="tries-src">‘규칙 없이’는 겪은 일을 예시로 다시 만든 화면입니다.</p>
      </div>
    </section>
  );
}

/* ───────── 2. 어떻게 — 값 · 규칙 · 검사 ───────── */

const SWATCHES = ["--lm-primary", "--lm-primary-soft", "--lm-fg", "--lm-muted", "--lm-border", "--lm-bg"];
const TOKEN_NAME: Record<string, string> = Object.fromEntries(COLOR_TOKENS);
const SHOWN_PICKS = ["switch", "alert-dialog", "toast", "field"].flatMap((name) => PICKS.find((p) => p.useDoc?.name === name) ?? []);

function HowRow({ no, title, link, art, children }: { no: string; title: string; link: [string, string]; art: ReactNode; children: ReactNode }) {
  return (
    <div className="how-row">
      <div>
        <span className="how-no">{no}</span>
        <h3>{title}</h3>
        <p>{children}</p>
        <a className="quiet-link" href={link[1]}>
          {link[0]}
        </a>
      </div>
      <div className="how-art">{art}</div>
    </div>
  );
}

function How() {
  return (
    <section className="home-sec">
      <header className="home-sec__head">
        <h2>세 겹으로 맞췄습니다</h2>
        <p>고를 수 있는 값을 줄이고, 고르는 규칙을 글로 남기고, 어긋나면 기계가 막습니다. 사람에게도 AI에게도 같은 규칙입니다.</p>
      </header>
      <HowRow
        no="01 값"
        title="값은 세 개만 정합니다"
        link={["토큰 보기", "#/tokens"]}
        art={
          <>
            <div className="how-art__cap">
              <code>lumen.css</code>
              <span>바꾸면 이 페이지 전체가 바뀝니다</span>
            </div>
            <LookBar />
            <div className="swatch-row">
              {SWATCHES.map((name) => (
                <span key={name}>
                  <i style={{ background: `var(${name})` }} />
                  {TOKEN_NAME[name]}
                </span>
              ))}
            </div>
          </>
        }
      >
        색상 · 진하기 · 둥글기 세 값에서 모든 색과 모서리를 계산합니다. AI가 고를 수 있는 파랑이 하나뿐이 됩니다.
      </HowRow>
      <HowRow
        no="02 규칙"
        title="AI가 읽는 규칙을 팀원도 같이 읽습니다"
        link={["고르기 표 전체 보기", FILE("ai/SKILL.md")]}
        art={
          <>
            <div className="how-art__cap">
              <span>
                <code>ai/SKILL.md</code> 고르기 표
              </span>
              <span>
                {PICKS.length}줄 중 {SHOWN_PICKS.length}줄
              </span>
            </div>
            <table className="pick-table">
              <thead>
                <tr>
                  <th>하고 싶은 것</th>
                  <th>쓸 것</th>
                  <th>쓰지 않을 것</th>
                </tr>
              </thead>
              <tbody>
                {SHOWN_PICKS.map((p) => (
                  <tr key={p.want}>
                    <td>{p.want}</td>
                    <td>
                      <a href={`#/c/${p.useDoc?.name}`}>{p.use.match(/^[\w()]+/)?.[0]}</a>
                    </td>
                    <td>
                      <s>{p.avoid}</s>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        }
      >
        Claude Code 스킬과 규칙 파일을 키트와 함께 배포합니다. 무엇을 만들 때 어떤 부품을 쓰고 무엇을 쓰지 않을지 {PICKS.length}가지
        경우로 정해 두었습니다. 컴포넌트 문서의 ‘언제 쓰나’도 같은 표에서 나옵니다.
      </HowRow>
      <HowRow
        no="03 검사"
        title="어긋나면 배포가 멈춥니다"
        link={["CI 기록 보기", `${REPO_URL}/actions`]}
        art={
          <>
            <div className="how-art__cap">
              <span>
                <code>pnpm check</code> · 화면 비교
              </span>
              <span>CI</span>
            </div>
            <pre className="lint-out">
              <span className="lint-out__bad">✕ settings.tsx lumen/no-raw-style</span>
              {"\n  색은 토큰으로 — #3b82f6 대신 var(--lm-…) 를 쓰세요\n"}
              <span className="lint-out__del">{'- <Button style={{ background: "#3b82f6" }}>저장</Button>'}</span>
              {"\n"}
              <span className="lint-out__add">{"+ <Button>저장</Button>"}</span>
            </pre>
            <div className="shot-strip">
              {Object.entries(BASELINES).map(([path, url]) => (
                <img key={path} src={url} alt="" loading="lazy" />
              ))}
            </div>
            <p className="how-art__foot">
              기준 그림 <b>{SHOTS}장</b> · lint 테스트 <b>{LINT_CASES}건</b> · 디자인 {DESIGN_COUNT}종 × 밝은 · 어두운 테마
            </p>
          </>
        }
      >
        토큰 밖의 색과 글자 크기는 lint가 막습니다. 모든 예시를 디자인 {DESIGN_COUNT}종과 밝은 · 어두운 테마로 찍어 기준 그림 {SHOTS}
        장과 견주고, 한 장이라도 다르면 배포하지 않습니다.
      </HowRow>
    </section>
  );
}

/* ───────── 3. 실제로 쓸 수 있나 ───────── */

function Use() {
  const [tags, setTags] = useState(false);
  return (
    <section className="home-sec use">
      <div>
        <h2>실제 제품에 쓰는 만큼 만들었습니다</h2>
        <p className="use__lead">
          컴포넌트 {COMPONENTS.length}개는 shadcn 과 같은 props 로 쓰고, 레지스트리에서 소스 파일로 받습니다. 옆의 화면은 키트
          부품만으로 짠 것입니다.
        </p>
        <CodeBlock label="프로젝트에 추가" code={INSTALL} />
        <ul className="cat-list">
          {CATEGORIES.map((category) => {
            const docs = COMPONENTS.filter((c) => c.category === category);
            return (
              <li key={category}>
                <b>
                  {category}
                  <small>{docs.length}</small>
                </b>
                <span>
                  {docs.slice(0, 5).map((d, i) => (
                    <span key={d.name}>
                      {i > 0 && " · "}
                      <a href={`#/c/${d.name}`}>{d.title}</a>
                    </span>
                  ))}
                  {docs.length > 5 && " …"}
                </span>
              </li>
            );
          })}
        </ul>
        <a className="quiet-link" href="#/components">
          컴포넌트 {COMPONENTS.length}개 모두 보기
        </a>
      </div>
      <figure className="use__app">
        <div className="showcase-frame">
          <Parts show={tags}>
            <Showcase />
          </Parts>
        </div>
        <figcaption>
          <span>키트 부품만으로 짠 업무 화면</span>
          <Label>
            부품 이름 보기
            <Switch checked={tags} onCheckedChange={setTags} />
          </Label>
        </figcaption>
      </figure>
    </section>
  );
}

/* ───────── 4. 제가 한 일 ───────── */

function Me() {
  return (
    <section className="home-sec me">
      <div>
        <h2>제가 한 일</h2>
        <div className="hero-actions">
          <Button onClick={() => go("story")}>만든 과정 읽기</Button>
          <a className="lm-btn lm-btn--outline lm-btn--default" href={REPO_URL}>
            GitHub
          </a>
        </div>
      </div>
      <div>
        <dl className="me-facts">
          <div>
            <dt>역할</dt>
            <dd>설계 · 개발 1인</dd>
          </div>
          <div>
            <dt>기간</dt>
            <dd>2개월</dd>
          </div>
          <div>
            <dt>쓰는 곳</dt>
            <dd>회사 제품 4개</dd>
          </div>
          <div>
            <dt>공개판</dt>
            <dd>회사 코드 없음</dd>
          </div>
        </dl>
        <ul className="me-did">
          <li>기획 목업을 컴포넌트 {COMPONENTS.length}개와 shadcn 레지스트리로 옮겼습니다.</li>
          <li>AI가 읽는 스킬 · 규칙 파일과, 규칙 밖의 값을 막는 lint 규칙을 만들었습니다.</li>
          <li>모든 예시를 찍어 견주는 화면 비교 검사와 배포 흐름을 만들었습니다.</li>
        </ul>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <div className="home wrap">
      <Hero />
      <How />
      <Use />
      <Me />
      <DocFooter />
    </div>
  );
}
