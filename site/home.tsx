// 첫 화면 — 첫 문장과 앱 화면을 나란히(앱은 붙어 있고, 내리면 토큰 → 부품 → AI → 검사로 바뀐다) · 컴포넌트 미리보기 카드 · 만든 과정
import { type ReactNode, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

import { Parts } from "./anatomy";
import { ABOUT, COMPONENTS, DESIGNS, INSTALL, SHOTS } from "./kit";
import { Showcase } from "./showcase";
import { ComponentCard, DocFooter, go, LookBar, ResultCard } from "./ui";

// ‘04 검사’에서 보이는 그림 — 화면 비교가 실제로 견주는 기준 그림(tests/)에서 예시 넷을 꺼낸다
const BASELINES = import.meta.glob<string>(
  "../tests/visual.spec.ts-snapshots/{button-variants,badge-variants,switch-settings,tabs-basic}-*.png",
  { eager: true, query: "?url", import: "default" },
);
const SHOT_ROWS = ["button-variants", "badge-variants", "switch-settings", "tabs-basic"];
const THEMES = { light: "밝은 테마", dark: "어두운 테마" };
const DESIGN_NAMES = Object.keys(DESIGNS) as (keyof typeof DESIGNS)[];
// 첫 문장 옆에서는 이름을 몇 개만 — 다 다는 것은 ‘02 부품’에서
const HERO_PARTS = ["input-group", "dropdown-menu", "button", "card", "badge", "switch"];

// 첫 문장 — 장면의 첫 장. 오른쪽 앱 화면에는 처음부터 부품 이름이 달려 있다
function Hero({ on }: { on: boolean }) {
  return (
    <header className="chapter hero" data-on={on || undefined}>
      <h1>
        AI도 팀의 규칙대로
        <br />
        화면을 짭니다
      </h1>
      <p className="hero-lead">
        회사에서 제품 4개가 함께 쓰는 UI 키트를 혼자 2개월 동안 만들었습니다. 이 사이트는 그 구조를 처음부터 다시 만든
        공개판입니다.
      </p>
      <div className="hero-actions">
        <Button onClick={() => go("story")}>만든 과정 보기</Button>
        <Button variant="outline" onClick={() => go("components")}>
          컴포넌트 {COMPONENTS.length}개
        </Button>
      </div>
      <p className="hero-meta">
        <span>
          컴포넌트<b>{COMPONENTS.length}</b>
        </span>
        <span>
          기준 그림<b>{SHOTS}</b>
        </span>
        <span>
          추가 패키지<b>0</b>
        </span>
      </p>
    </header>
  );
}

function Chapter({ no, title, on, children }: { no: string; title: string; on: boolean; children: ReactNode }) {
  return (
    <article className="chapter" data-on={on || undefined}>
      <span className="chapter-no">{no}</span>
      <h2>{title}</h2>
      {children}
    </article>
  );
}

// 장면 — 앱 화면(무대)은 붙어 있고, 지나가는 장(첫 문장 0, 01~04)에 따라 같은 화면이 다르게 보인다
function Scenes() {
  const [scene, setScene] = useState(0);
  const chapters = useRef<HTMLDivElement>(null);
  const sticky = useRef<HTMLDivElement>(null);

  // 가운데 줄에 걸린 장이 지금 장면. 좁은 화면에서는 무대가 위에 붙으니, 그 아래 남은 자리의 가운데 줄로 본다
  useEffect(() => {
    const stacked = matchMedia("(max-width: 1100px)");
    const sync = () => {
      const line = stacked.matches ? (sticky.current!.getBoundingClientRect().bottom + innerHeight) / 2 : innerHeight / 2;
      let next = 0;
      [...chapters.current!.children].forEach((chapter, i) => {
        if (chapter.getBoundingClientRect().top <= line) next = i;
      });
      setScene(next);
    };
    sync();
    addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync);
    return () => {
      removeEventListener("scroll", sync);
      removeEventListener("resize", sync);
    };
  }, []);

  return (
    <section className="scenes">
      <div className="scenes-inner">
        <div className="chapters" ref={chapters}>
          <Hero on={scene === 0} />
          <Chapter no="01 토큰" title="값 세 개가 모양을 정합니다" on={scene === 1}>
            <p>색상 · 진하기 · 둥글기에서 모든 색과 모서리를 계산합니다. 바꾸면 이 화면과 페이지 전체가 함께 바뀝니다.</p>
            <LookBar />
          </Chapter>
          <Chapter no="02 부품" title="그림이 아니라 실제 부품" on={scene === 2}>
            <p>이 화면은 키트 컴포넌트만으로 짰습니다. 점선 위의 이름을 누르면 그 부품의 문서로 갑니다.</p>
            <p>팀원은 레지스트리에서 소스 파일로 받습니다.</p>
            <code>{INSTALL}</code>
          </Chapter>
          <Chapter no="03 AI" title="AI도 같은 부품을 고릅니다" on={scene === 3}>
            <div className="bubble">팀 알림 설정 화면 만들어 줘</div>
            <ul className="ticks">
              <li>스킬에서 Switch 를 고름</li>
              <li>레지스트리에서 추가</li>
              <li>규칙 밖의 색과 크기는 lint가 막음</li>
            </ul>
            <a className="quiet-link" href="#/start">
              AI와 함께 시작하기
            </a>
          </Chapter>
          <Chapter no="04 검사" title="어긋나면 배포가 멈춥니다" on={scene === 4}>
            <p>
              모든 예시를 디자인 {DESIGN_NAMES.length}종과 밝은 · 어두운 테마로 찍어 기준 그림 {SHOTS}장과 견줍니다.
              하나라도 달라지면 배포하지 않습니다.
            </p>
            <a className="quiet-link" href="#/story">
              만든 과정에서 더 보기
            </a>
          </Chapter>
        </div>

        <div className="scene-sticky" ref={sticky}>
          <div className="scene-stage" data-scene={scene}>
            <Parts show={scene === 0 || scene === 2} only={scene === 0 ? HERO_PARTS : undefined}>
              <Showcase />
            </Parts>
            <div className="scene-over scene-over--ai" inert={scene !== 3}>
              <p>AI가 짜도, 팀원이 짜도 같은 화면</p>
              <ResultCard />
            </div>
            <div className="scene-over scene-over--shots" inert={scene !== 4}>
              {/* 그림은 03에 들어설 때 미리 받는다 */}
              {scene >= 3 && (
                <div className="shots">
                  {Object.values(THEMES).map((label) => (
                    <b key={label}>{label}</b>
                  ))}
                  {SHOT_ROWS.flatMap((row) =>
                    Object.entries(THEMES).flatMap(([theme, label]) =>
                      DESIGN_NAMES.map((design) => (
                        <img
                          key={`${row}-${design}-${theme}`}
                          src={BASELINES[`../tests/visual.spec.ts-snapshots/${row}-${design}-${theme}-linux.png`]}
                          alt={`${row} · ${DESIGNS[design].label} · ${label}`}
                        />
                      )),
                    ),
                  )}
                </div>
              )}
              <p>
                화면 비교가 견주는 기준 그림 {SHOTS}장 중 {SHOT_ROWS.length * DESIGN_NAMES.length * 2}장입니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="gallery wrap">
      <header className="big-head">
        <h2>
          컴포넌트
          <br />
          {COMPONENTS.length}개
        </h2>
        <p>카드 안에 든 것은 그림이 아니라 실제 부품입니다. 위에서 바꾼 색과 둥글기가 여기에도 그대로 적용됩니다.</p>
      </header>
      <div className="cards">
        {COMPONENTS.map((c) => (
          <ComponentCard key={c.name} doc={c} />
        ))}
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="closing">
      <div className="closing-inner wrap">
        <div>
          <small>만든 과정</small>
          <h2>
            회사에서 만든 키트를
            <br />
            처음부터 다시 만들었습니다
          </h2>
          <ul>
            {ABOUT.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
            <li>회사 코드와 디자인 없음</li>
          </ul>
        </div>
        <Button size="lg" variant="outline" onClick={() => go("story")}>
          만든 과정 보기
        </Button>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <div className="home">
      <Scenes />
      <Gallery />
      <Closing />
      <div className="wrap">
        <DocFooter />
      </div>
    </div>
  );
}
