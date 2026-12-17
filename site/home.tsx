// 첫 화면 — 히어로 · 쇼케이스 · 부품 띠 · 숫자 · 역할 · 말로 찾기 · 키트에 담긴 것 · 소식 · 요청 · 사이트 지도
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  CATEGORIES,
  CHANGES,
  COMPONENTS,
  DESIGNS,
  findComponents,
  INSTALL,
  ISSUES_URL,
  REPO_URL,
  SECTIONS,
  SHOTS,
  VERSION,
} from "./kit";
import { Showcase } from "./showcase";
import { CopyButton, DesignPicker, go, HomeHead, Icon, type Icons, Tile, usePrefs } from "./ui";

const section = (id: string) => SECTIONS.find((s) => s.id === id)!;
const EXAMPLES = COMPONENTS.reduce((n, c) => n + c.examples.length, 0);
const BY_CATEGORY = CATEGORIES.map((cat) => `${cat} ${COMPONENTS.filter((c) => c.category === cat).length}`).join(" · ");

function Hero() {
  const latest = CHANGES[0];
  return (
    <section className="hero">
      <span className="hero-mark">
        <span className="brand-mark brand-mark--lg" />
      </span>
      <a className="news-pill" href="#/changelog">
        <Badge>새 소식</Badge>
        {latest.date} 업데이트 · v{VERSION}
        <Icon name="arrow" size={14} />
      </a>
      <h1>
        토큰을 바꾸면
        <br />
        <em>모든 화면</em>이 바뀝니다
      </h1>
      <p className="hero-lead">
        shadcn과 같은 props로 쓰고, 모양은 CSS 토큰이 정하는 UI 키트입니다.{" "}
        <br />
        레지스트리로 추가하고, 디자인 · 테마는 토큰 값만 바꿉니다.
      </p>
      <div className="hero-actions">
        <Button size="lg" onClick={() => go("components")}>
          컴포넌트 보기 <Icon name="arrow" />
        </Button>
        <Button size="lg" variant="outline" onClick={() => go("install")}>
          직접 시작
        </Button>
        <div className="command">
          <span>$</span>
          <code>{INSTALL}</code>
          <CopyButton text={INSTALL} label="" />
        </div>
      </div>
      <DesignPicker withTheme />
    </section>
  );
}

function ShowcaseBlock() {
  const { design } = usePrefs();
  return (
    <section className="showcase">
      <div className="showcase-frame" data-design={design}>
        <Showcase />
      </div>
      <p className="showcase-caption">그림이 아니라 실제 부품입니다. 탭 · 스위치를 눌러 보고, 위에서 디자인을 바꿔 보세요.</p>
    </section>
  );
}

function Ribbon() {
  const chips = COMPONENTS.map((c) => (
    <a key={c.name} href={`#/c/${c.name}`} className="ribbon-chip">
      {c.title}
    </a>
  ));
  return (
    <section className="ribbon">
      <span className="ribbon-label">부품</span>
      <div className="ribbon-track">
        <div className="ribbon-run">{chips}</div>
        <div className="ribbon-run" aria-hidden="true" inert>
          {chips}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats">
      {[
        [COMPONENTS.length, "컴포넌트", BY_CATEGORY],
        [EXAMPLES, "사용 예시", "코드 탭 = 실제 예시 소스"],
        [Object.keys(DESIGNS).length, "디자인", "밝은 · 어두운 테마"],
        [SHOTS, "화면 비교", "예시 × 디자인 × 테마, CI 에서"],
      ].map(([n, label, sub]) => (
        <div key={label}>
          <b>{n}</b>
          <span>{label}</span>
          <small>{sub}</small>
        </div>
      ))}
    </section>
  );
}

const ROLES: { icon: Icons; tone: string; title: string; text: string; links: [string, string, string][] }[] = [
  {
    icon: "pen",
    tone: "foundations",
    title: "디자인",
    text: "토큰 값만 바꾸면 모든 컴포넌트가 따라옵니다. 디자인 3종을 견주고 새 디자인을 더합니다.",
    links: [
      ["design", "디자인 · 테마", "3종 · 밝은/어두운"],
      ["tokens", "토큰", "색 · 글자 · 둥글기 · 그림자"],
      ["components", "컴포넌트 전체 보기", `${COMPONENTS.length}개 미리보기`],
    ],
  },
  {
    icon: "code",
    tone: "components",
    title: "개발",
    text: "필요한 것만 레지스트리로 추가하고, 새 판이 나오면 같은 명령으로 다시 추가합니다.",
    links: [
      ["install", "직접 시작", "레지스트리 · 추가 명령"],
      ["c/button", "컴포넌트", "예시 · 코드 · Props"],
      ["update", "업데이트 · 문제 해결", "다시 추가 · 막힐 때"],
    ],
  },
  {
    icon: "eye",
    tone: "start",
    title: "처음 오신 분",
    text: "이 키트가 무엇을 풀려고 했는지, 어떻게 검사하고 배포하는지 봅니다.",
    links: [
      ["intro", "소개", "원칙 · 만드는 흐름"],
      ["changelog", "변경 이력", `v${VERSION}`],
      [REPO_URL, "GitHub 저장소", "소스 · CI · 화면 비교"],
    ],
  },
];

function Roles() {
  return (
    <section className="home-block">
      <HomeHead eyebrow="함께 쓰기" title="역할마다 시작하는 곳">
        <p>디자인 · 개발이 같은 키트를 봅니다. 맡은 일에 맞는 곳부터 여세요.</p>
      </HomeHead>
      <div className="roles">
        {ROLES.map((role) => (
          <div key={role.title} className="role" data-tone={role.tone}>
            <span className="tile tile--lg">
              <Icon name={role.icon} size={18} />
            </span>
            <h3>{role.title}</h3>
            <p>{role.text}</p>
            <ul>
              {role.links.map(([to, title, sub]) => (
                <li key={title}>
                  <a href={to.startsWith("http") ? to : `#/${to}`}>
                    <span>
                      <b>{title}</b>
                      <small>{sub}</small>
                    </span>
                    <Icon name={to.startsWith("http") ? "external" : "arrow"} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const ASKS = ["켜고 끄는 설정", "불러오는 중", "진행 상황", "단축키 보이기", "오류 표시"];

function Ask() {
  const { openSearch } = usePrefs();
  const [text, setText] = useState(ASKS[0]);
  const [asked, setAsked] = useState(ASKS[0]);
  const [top, ...more] = findComponents(asked);
  return (
    <section className="home-block ask">
      <div className="ask-text">
        <HomeHead eyebrow="말로 찾기" title="이름을 몰라도 찾습니다">
          <p>
            ‘켜고 끄는 설정’처럼 쓰고 싶은 것을 적으면, 이름 · 설명이 맞는 컴포넌트와 추가 명령을 보여 줍니다.
          </p>
        </HomeHead>
        <button className="search-pill" onClick={openSearch}>
          <Icon name="search" />
          컴포넌트 · 페이지 · 토큰까지 찾기
          <Kbd>⌘K</Kbd>
        </button>
      </div>
      <div className="ask-card">
        <div className="ask-card__head">
          <span className="brand-mark brand-mark--sm" />
          <b>말로 찾기</b>
          <span className="muted">쓰고 싶은 화면을 적으면 맞는 부품을 찾아요</span>
        </div>
        <div className="ask-bubble">{asked}</div>
        <div className="ask-answer">
          {top ? (
            <>
              <p>
                <a href={`#/c/${top.name}`}>
                  {top.title} · @lumen/{top.name}
                </a>
                을 쓰면 돼요. {top.description}
              </p>
              <pre>npx shadcn@latest add @lumen/{top.name}</pre>
              {more.length > 0 && (
                <p className="muted">
                  비슷한 것:{" "}
                  {more.map((c, i) => (
                    <span key={c.name}>
                      {i > 0 && " · "}
                      <a href={`#/c/${c.name}`}>{c.title}</a>
                    </span>
                  ))}
                </p>
              )}
            </>
          ) : (
            <p>
              맞는 부품이 없어요. <a href="#/request">추가 요청</a>으로 남겨 주세요.
            </p>
          )}
        </div>
        <div className="ask-chips">
          {ASKS.map((q) => (
            <button
              key={q}
              aria-pressed={q === asked}
              onClick={() => {
                setText(q);
                setAsked(q);
              }}
            >
              {q}
            </button>
          ))}
        </div>
        <form
          className="ask-input"
          onSubmit={(e) => {
            e.preventDefault();
            setAsked(text);
          }}
        >
          <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="예: 진행 상황, 켜고 끄기" aria-label="말로 찾기" />
          <Button size="icon" type="submit" aria-label="찾기">
            <Icon name="arrow" />
          </Button>
        </form>
      </div>
    </section>
  );
}

function BentoFoot({ id, title, text, meta, to }: { id: string; title: string; text: string; meta: string; to: string }) {
  return (
    <a className="bento-foot" href={to.startsWith("http") ? to : `#/${to}`}>
      <b>
        {id === "compare" ? (
          <span className="tile" data-tone="start">
            <Icon name="eye" size={14} />
          </span>
        ) : (
          <Tile section={section(id)} />
        )}
        {title}
        <Icon name="arrow" size={14} />
      </b>
      <span>{text}</span>
      <small>{meta}</small>
    </a>
  );
}

function Bento() {
  const { design } = usePrefs();
  return (
    <section className="home-block">
      <HomeHead eyebrow="둘러보기" title="키트에 담긴 것">
        <p>눌러 볼 수 있는 카드는 실제 키트 부품입니다.</p>
      </HomeHead>
      <div className="bento">
        <div className="bento-card bento-card--components">
          <div className="bento-demo" data-design={design}>
            <Tabs defaultValue="all" className="bento-tabs">
              <TabsList>
                <TabsTrigger value="all">전체</TabsTrigger>
                <TabsTrigger value="shared">공유</TabsTrigger>
                <TabsTrigger value="mine">내 문서</TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                <ul className="bento-list">
                  {[
                    ["디자인 원칙.md", "완료", "secondary"],
                    ["토큰 이름표.xlsx", "검토", "outline"],
                    ["다크 테마 점검.pdf", "변환 중", ""],
                    ["온보딩 문구.docx", "완료", "secondary"],
                  ].map(([name, status, variant]) => (
                    <li key={name}>
                      {name}
                      {status === "변환 중" ? (
                        <Progress value={62} aria-label={`${name} 변환`} />
                      ) : (
                        <Badge variant={variant as "secondary" | "outline"}>{status}</Badge>
                      )}
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="shared">
                <p className="muted">공유된 문서 2개</p>
              </TabsContent>
              <TabsContent value="mine">
                <p className="muted">내 문서 7개</p>
              </TabsContent>
            </Tabs>
            <div className="bento-row">
              <Label>
                <Switch defaultChecked />
                알림 받기
              </Label>
              <Button variant="outline" size="sm">
                미리 보기
              </Button>
              <Button size="sm">저장하기</Button>
            </div>
          </div>
          <BentoFoot
            id="components"
            to="components"
            title="컴포넌트"
            text="shadcn 과 같은 props 로 씁니다. 모양은 토큰이 정합니다."
            meta={`${COMPONENTS.length}개 · ${BY_CATEGORY}`}
          />
        </div>

        <div className="bento-card bento-card--start">
          <div className="bento-demo bento-terminal">
            <div>
              <span className="mono">$</span> npx shadcn add @lumen/button
            </div>
            <div className="ok">✓ src/components/ui/button.tsx</div>
            <div className="ok">✓ src/styles/lumen.css</div>
            <div className="ok">✓ src/lib/utils.ts</div>
          </div>
          <BentoFoot
            id="start"
            to="install"
            title="시작하기"
            text="레지스트리를 한 번 등록하고 필요한 것만 추가합니다."
            meta="직접 시작 · 업데이트 · 추가 요청"
          />
        </div>

        <div className="bento-card bento-card--foundations">
          <div className="bento-demo bento-type" data-design={design}>
            <b>Aa 가</b>
            <div className="bento-swatches">
              {["--lm-primary", "--lm-fg", "--lm-muted", "--lm-primary-soft", "--lm-danger"].map((v) => (
                <span key={v} style={{ background: `var(${v})` }} />
              ))}
            </div>
            <div className="bento-dots">
              {Object.keys(DESIGNS).map((id) => (
                <span key={id} className="design-dot" data-design={id} data-on={id === design || undefined} />
              ))}
            </div>
          </div>
          <BentoFoot
            id="foundations"
            to="design"
            title="기초"
            text="디자인 3종과 밝은 · 어두운 테마, 화면을 이루는 토큰입니다."
            meta="Lumen · Warm · Mono"
          />
        </div>

        <div className="bento-card bento-card--changelog">
          <div className="bento-demo bento-timeline">
            {CHANGES.map((c) => (
              <div key={c.version}>
                <span className="mono">v{c.version}</span>
                {c.items[0].text.split(" — ")[0]}
              </div>
            ))}
          </div>
          <BentoFoot
            id="changelog"
            to="changelog"
            title="변경 이력"
            text="판마다 바뀐 것과 다시 받을 명령입니다."
            meta={`v${VERSION}`}
          />
        </div>

        <div className="bento-card bento-card--compare">
          <div className="bento-demo bento-compare" data-design={design}>
            {["기준", "새 판", "차이"].map((label, i) => (
              <figure key={label} data-diff={i === 2 || undefined}>
                <div>
                  <Button size="sm" style={i > 0 ? { paddingInline: 18 } : undefined}>
                    저장
                  </Button>
                </div>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
          <BentoFoot
            id="compare"
            to="intro"
            title="화면 비교"
            text="예시마다 디자인 3종 × 테마 2를 찍어 견줍니다. 모양이 달라지면 배포하지 않습니다."
            meta={`${SHOTS}장 · Playwright · GitHub Actions`}
          />
        </div>
      </div>
    </section>
  );
}

function Recent() {
  const items = CHANGES.flatMap((c) => c.items.map((item) => ({ ...item, date: c.date, version: c.version }))).slice(0, 5);
  return (
    <section className="home-block">
      <HomeHead eyebrow="소식" title="최근에 바뀐 것">
        <p>판마다 바뀐 것과 지금 판을 한곳에 둡니다.</p>
        <a className="more" href="#/changelog">
          변경 이력 전체 <Icon name="arrow" size={14} />
        </a>
      </HomeHead>
      <div className="recent">
        <ul className="recent-list">
          {items.map((item) => (
            <li key={item.text}>
              <span className="mono muted">{item.date}</span>
              <div>
                <p>{item.text}</p>
                {item.readd && (
                  <div className="chips">
                    {item.readd.slice(0, 4).map((n) => (
                      <Badge key={n} variant="outline" className="mono">
                        @lumen/{n}
                      </Badge>
                    ))}
                    {item.readd.length > 4 && <span className="muted small">+{item.readd.length - 4}</span>}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className="recent-versions">
          {CHANGES.map((c) => (
            <a key={c.version} href="#/changelog">
              <small>Lumen UI 판</small>
              <b className="mono">v{c.version}</b>
              <span className="muted">
                {c.date} · 변경 {c.items.length}건
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function RequestBand() {
  return (
    <section className="request-band">
      <span className="brand-mark brand-mark--lg" />
      <h2>필요한 부품이 없나요?</h2>
      <p>새 컴포넌트 · 고칠 점은 GitHub 이슈로 남겨 주세요. 받으면 레지스트리 · 문서 · 화면 비교까지 함께 더합니다.</p>
      <div className="row">
        <Button onClick={() => open(ISSUES_URL)}>
          이슈 남기기 <Icon name="arrow" />
        </Button>
        <Button variant="ghost" onClick={() => open(REPO_URL)}>
          저장소 보기 <Icon name="external" />
        </Button>
      </div>
    </section>
  );
}

export function SiteMap() {
  return (
    <footer className="sitemap">
      <div className="sitemap-cols">
        {SECTIONS.map((s) => (
          <div key={s.id}>
            <b>
              <Tile section={s} />
              {s.label}
            </b>
            {s.pages
              .filter((p) => !p.path.startsWith("c/"))
              .map((p) => (
                <a key={p.path} href={`#/${p.path}`}>
                  {p.title}
                </a>
              ))}
          </div>
        ))}
      </div>
      <div className="sitemap-bottom">
        <span>
          <span className="brand-mark brand-mark--sm" /> Lumen UI · v{VERSION} · {CHANGES[0].date}
        </span>
        <span>
          <a href="#/changelog">변경 이력</a>
          <a href="#/request">추가 요청</a>
          <a href="llms.txt">llms.txt</a>
          <a href={REPO_URL}>저장소</a>
        </span>
      </div>
      <p className="sitemap-note">사내 UI 키트의 구조를 개인 포트폴리오용으로 처음부터 다시 구현했습니다. 회사 코드 · 디자인은 들어 있지 않습니다.</p>
    </footer>
  );
}

export function Home() {
  return (
    <div className="home">
      <Hero />
      <ShowcaseBlock />
      <Ribbon />
      <Stats />
      <Roles />
      <Ask />
      <Bento />
      <Recent />
      <RequestBand />
      <SiteMap />
    </div>
  );
}
