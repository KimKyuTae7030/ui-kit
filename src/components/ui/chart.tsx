import * as React from "react";

import { cn } from "@/lib/utils";

// 차트 — 라이브러리 없이 SVG 로. 막대(크기 비교) · 선(시간에 따른 변화) · 세그먼트 막대(하나를 나눈 몫).
// 계열이 하나인 막대 · 선은 강조색 하나, 세그먼트 막대는 고정된 범주 색(--lm-chart-1~6, 색각 이상 검사를 통과한 순서)을 쓴다.
// 가리키거나 차트에 포커스를 두고 ← → 로 옮기면 값이 뜨고, 모든 값은 ‘표로 보기’에도 있다
export type ChartDatum = { label: string; value: number };

const DEFAULT_FORMAT = new Intl.NumberFormat("ko").format;

// 축 눈금 — 1 · 2 · 5 × 10ⁿ 간격으로 네 칸 안쪽
function ticks(max: number) {
  if (max <= 0) return [0, 1];
  const raw = max / 4;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * pow).find((s) => s >= raw)!;
  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, i) => i * step);
}

function useWidth<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);
  const [width, setWidth] = React.useState(0);
  React.useLayoutEffect(() => {
    const el = ref.current!;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

// 가리키기 · 키보드로 고른 칸 — 둘 다 같은 값을 보인다
function useActive(count: number) {
  const [active, setActive] = React.useState<number | null>(null);
  const onKeyDown = (e: React.KeyboardEvent) => {
    const at = active ?? -1;
    const to = { ArrowRight: at + 1, ArrowLeft: at < 0 ? count - 1 : at - 1, Home: 0, End: count - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setActive(Math.max(0, Math.min(count - 1, to)));
  };
  return { active, setActive, onKeyDown, onBlur: () => setActive(null) };
}

function ChartFrame({
  title,
  description,
  data,
  format,
  tooltip,
  className,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  data: ChartDatum[];
  format: (n: number) => string;
  tooltip: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <figure data-slot="chart" className={cn("lm-chart", className)}>
      <figcaption className="lm-chart__caption">
        <span className="lm-chart__title">{title}</span>
        {description && <span className="lm-chart__description">{description}</span>}
      </figcaption>
      <div className="lm-chart__plot">
        {children}
        {tooltip}
      </div>
      <details className="lm-chart__table">
        <summary>표로 보기</summary>
        <table>
          <tbody>
            {data.map((d) => (
              <tr key={d.label}>
                <th scope="row">{d.label}</th>
                <td>{format(d.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

function Tooltip({ datum, x, y, format, extra }: { datum?: ChartDatum; x: number; y: number; format: (n: number) => string; extra?: string }) {
  return (
    <div role="status" className="lm-chart__tooltip" hidden={!datum} style={{ left: x, top: y }}>
      {datum && (
        <>
          <strong>
            {format(datum.value)}
            {extra && <small> · {extra}</small>}
          </strong>
          <span>{datum.label}</span>
        </>
      )}
    </div>
  );
}

const PAD = { top: 20, right: 12, bottom: 26, left: 40 };

type XYProps = {
  data: ChartDatum[];
  title: string;
  description?: React.ReactNode;
  height?: number;
  format?: (n: number) => string;
  className?: string;
};

// 막대 — 기둥은 24px 를 넘지 않고, 위만 둥글고 바닥은 각지게. 가장 큰 값에만 숫자를 단다
export function BarChart({ data, title, description, height = 220, format = DEFAULT_FORMAT, className }: XYProps) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const { active, setActive, onKeyDown, onBlur } = useActive(data.length);
  const yTicks = ticks(Math.max(...data.map((d) => d.value)));
  const top = yTicks[yTicks.length - 1];
  const plotW = Math.max(0, width - PAD.left - PAD.right);
  const plotH = height - PAD.top - PAD.bottom;
  const band = plotW / data.length;
  const barW = Math.min(24, band * 0.6);
  const y = (v: number) => PAD.top + plotH - (v / top) * plotH;
  const maxAt = data.reduce((m, d, i) => (d.value > data[m].value ? i : m), 0);
  const cx = (i: number) => PAD.left + band * (i + 0.5);

  return (
    <ChartFrame
      title={title}
      description={description}
      data={data}
      format={format}
      className={className}
      tooltip={<Tooltip datum={active === null ? undefined : data[active]} x={active === null ? 0 : cx(active)} y={active === null ? 0 : y(data[active].value)} format={format} />}
    >
      <div ref={ref} className="lm-chart__surface">
        {width > 0 && (
          <svg
            width={width}
            height={height}
            role="img"
            aria-label={`${title} — 막대 ${data.length}개. ← → 로 값을 읽습니다`}
            tabIndex={0}
            onKeyDown={onKeyDown}
            onBlur={onBlur}
            onPointerLeave={() => setActive(null)}
            onPointerMove={(e) => {
              const i = Math.floor((e.clientX - e.currentTarget.getBoundingClientRect().left - PAD.left) / band);
              setActive(i >= 0 && i < data.length ? i : null);
            }}
          >
            {yTicks.map((t) => (
              <g key={t}>
                <line className={t === 0 ? "lm-chart__baseline" : "lm-chart__grid"} x1={PAD.left} x2={width - PAD.right} y1={y(t)} y2={y(t)} />
                <text className="lm-chart__tick" x={PAD.left - 8} y={y(t)} dy="0.32em" textAnchor="end">
                  {format(t)}
                </text>
              </g>
            ))}
            {data.map((d, i) => {
              const x = cx(i) - barW / 2;
              const h = Math.max(0, y(0) - y(d.value));
              const r = Math.min(4, h, barW / 2);
              return (
                <g key={d.label}>
                  <path
                    className="lm-chart__bar"
                    data-active={active === i || undefined}
                    d={`M${x},${y(0)}V${y(d.value) + r}Q${x},${y(d.value)} ${x + r},${y(d.value)}H${x + barW - r}Q${x + barW},${y(d.value)} ${x + barW},${y(d.value) + r}V${y(0)}Z`}
                  />
                  <text className="lm-chart__tick" x={cx(i)} y={height - 8} textAnchor="middle">
                    {d.label}
                  </text>
                  {i === maxAt && (
                    <text className="lm-chart__value" x={cx(i)} y={y(d.value) - 6} textAnchor="middle">
                      {format(d.value)}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        )}
      </div>
    </ChartFrame>
  );
}

// 선 — 2px 선과 옅은 면, 끝점에 값. 가리키면 세로 기준선이 가장 가까운 칸에 붙는다
export function LineChart({ data, title, description, height = 220, format = DEFAULT_FORMAT, className }: XYProps) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const { active, setActive, onKeyDown, onBlur } = useActive(data.length);
  const yTicks = ticks(Math.max(...data.map((d) => d.value)));
  const top = yTicks[yTicks.length - 1];
  const plotW = Math.max(0, width - PAD.left - PAD.right - 28); // 끝 값이 들어갈 자리
  const plotH = height - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (data.length > 1 ? (plotW * i) / (data.length - 1) : plotW / 2);
  const y = (v: number) => PAD.top + plotH - (v / top) * plotH;
  const line = data.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d.value)}`).join("");
  const last = data.length - 1;

  return (
    <ChartFrame
      title={title}
      description={description}
      data={data}
      format={format}
      className={className}
      tooltip={<Tooltip datum={active === null ? undefined : data[active]} x={active === null ? 0 : x(active)} y={PAD.top} format={format} />}
    >
      <div ref={ref} className="lm-chart__surface">
        {width > 0 && (
          <svg
            width={width}
            height={height}
            role="img"
            aria-label={`${title} — 점 ${data.length}개. ← → 로 값을 읽습니다`}
            tabIndex={0}
            onKeyDown={onKeyDown}
            onBlur={onBlur}
            onPointerLeave={() => setActive(null)}
            onPointerMove={(e) => {
              const px = e.clientX - e.currentTarget.getBoundingClientRect().left;
              setActive(Math.max(0, Math.min(last, Math.round(((px - PAD.left) / plotW) * last))));
            }}
          >
            {yTicks.map((t) => (
              <g key={t}>
                <line className={t === 0 ? "lm-chart__baseline" : "lm-chart__grid"} x1={PAD.left} x2={width - PAD.right} y1={y(t)} y2={y(t)} />
                <text className="lm-chart__tick" x={PAD.left - 8} y={y(t)} dy="0.32em" textAnchor="end">
                  {format(t)}
                </text>
              </g>
            ))}
            {data.map((d, i) => (
              <text key={d.label} className="lm-chart__tick" x={x(i)} y={height - 8} textAnchor="middle">
                {d.label}
              </text>
            ))}
            <path className="lm-chart__area" d={`${line}L${x(last)},${y(0)}L${x(0)},${y(0)}Z`} />
            <path className="lm-chart__line" d={line} />
            {active !== null && <line className="lm-chart__crosshair" x1={x(active)} x2={x(active)} y1={PAD.top} y2={y(0)} />}
            {[...new Set([last, active ?? last])].map((i) => (
              <circle key={i} className="lm-chart__dot" cx={x(i)} cy={y(data[i].value)} r={4} />
            ))}
            <text className="lm-chart__value" x={x(last) + 8} y={y(data[last].value)} dy="0.32em">
              {format(data[last].value)}
            </text>
          </svg>
        )}
      </div>
    </ChartFrame>
  );
}

// 세그먼트 막대 — 하나를 몇 몫으로 나눴는지 한눈에. 6몫까지(넘으면 ‘기타’로 묶는다). 몫마다 칸이 넓으면 비율을 안에 적고,
// 좁으면 적지 않는다(칸마다 컨테이너 질의). 이름은 아래 범례에
export function SegmentedBar({ data, title, description, format = DEFAULT_FORMAT, className }: Omit<XYProps, "height">) {
  const { active, setActive, onKeyDown, onBlur } = useActive(data.length);
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const share = (v: number) => `${Math.round((v / total) * 100)}%`;
  const before = (i: number) => data.slice(0, i).reduce((sum, d) => sum + d.value, 0) + data[i].value / 2;
  const [ref, width] = useWidth<HTMLDivElement>();

  return (
    <ChartFrame
      title={title}
      description={description}
      data={data}
      format={format}
      className={className}
      tooltip={
        <Tooltip
          datum={active === null ? undefined : data[active]}
          x={active === null ? 0 : (before(active) / total) * width}
          y={0}
          format={format}
          extra={active === null ? undefined : share(data[active].value)}
        />
      }
    >
      <div
        ref={ref}
        role="img"
        aria-label={`${title} — ${data.map((d) => `${d.label} ${share(d.value)}`).join(", ")}`}
        tabIndex={0}
        className="lm-chart__segments"
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        onPointerLeave={() => setActive(null)}
      >
        {data.map((d, i) =>
          d.value > 0 ? (
            <span
              key={d.label}
              className="lm-chart__segment"
              data-slot-index={i + 1}
              data-active={active === i || undefined}
              style={{ flexGrow: d.value }}
              onPointerEnter={() => setActive(i)}
            >
              <span aria-hidden="true">{share(d.value)}</span>
            </span>
          ) : null,
        )}
      </div>
      <ul className="lm-chart__legend" aria-hidden="true">
        {data.map((d, i) => (
          <li key={d.label} data-slot-index={i + 1}>
            {d.label}
          </li>
        ))}
      </ul>
    </ChartFrame>
  );
}
