import * as React from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

// 날짜 고르기 — Calendar(달력 격자, role=grid)와 DatePicker(버튼 + 팝오버 안의 Calendar). 이름 · 요일은 Intl 로.
// ← → 하루, ↑ ↓ 한 주, PageUp · PageDown 한 달, Home · End 주의 처음 · 끝, Enter 로 고르기. 탭 자리는 고른 날(없으면 오늘)
const addDays = (date: Date, n: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const addMonths = (date: Date, n: number) => {
  const last = new Date(date.getFullYear(), date.getMonth() + n + 1, 0).getDate(); // 1월 31일 → 2월 28일
  return new Date(date.getFullYear(), date.getMonth() + n, Math.min(date.getDate(), last));
};
const sameDay = (a?: Date, b?: Date) => !!a && !!b && a.toDateString() === b.toDateString();
const iso = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const Chevron = ({ d }: { d: string }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export function Calendar({
  value,
  defaultValue,
  onValueChange,
  today = new Date(),
  locale = "ko",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date) => void;
  /** 오늘 — 문서 · 테스트에서 날짜를 고정할 때 */
  today?: Date;
  locale?: string;
}) {
  const [own, setOwn] = React.useState(defaultValue);
  const selected = value ?? own;
  const [focus, setFocus] = React.useState(() => selected ?? today);
  const grid = React.useRef<HTMLTableElement>(null);
  const moved = React.useRef(false); // 키로 옮겼을 때만 포커스를 따라간다 (달 바꾸기 버튼은 제자리)
  React.useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
  }, [focus]);

  const titleId = `lm-calendar-${React.useId().replace(/[^\w-]/g, "")}`;
  const month = new Date(focus.getFullYear(), focus.getMonth(), 1);
  const start = addDays(month, -month.getDay()); // 6주 × 7일, 일요일부터
  const days = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "narrow" });
  const full = new Intl.DateTimeFormat(locale, { dateStyle: "full" });

  const choose = (date: Date) => {
    if (value === undefined) setOwn(date);
    onValueChange?.(date);
    setFocus(date);
  };

  return (
    <div data-slot="calendar" className={cn("lm-calendar", className)} {...props}>
      <div className="lm-calendar__head">
        <button type="button" className="lm-btn lm-btn--ghost lm-btn--icon" aria-label="이전 달" onClick={() => setFocus(addMonths(focus, -1))}>
          <Chevron d="m10 4-4 4 4 4" />
        </button>
        <div id={titleId} className="lm-calendar__title" aria-live="polite">
          {new Intl.DateTimeFormat(locale, { year: "numeric", month: "long" }).format(month)}
        </div>
        <button type="button" className="lm-btn lm-btn--ghost lm-btn--icon" aria-label="다음 달" onClick={() => setFocus(addMonths(focus, 1))}>
          <Chevron d="m6 4 4 4-4 4" />
        </button>
      </div>
      <table
        ref={grid}
        role="grid"
        aria-labelledby={titleId}
        className="lm-calendar__grid"
        onKeyDown={(e) => {
          const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
          const next =
            step !== undefined
              ? addDays(focus, step)
              : e.key === "Home"
                ? addDays(focus, -focus.getDay())
                : e.key === "End"
                  ? addDays(focus, 6 - focus.getDay())
                  : e.key === "PageUp" || e.key === "PageDown"
                    ? addMonths(focus, (e.key === "PageUp" ? -1 : 1) * (e.shiftKey ? 12 : 1))
                    : undefined;
          if (!next) return;
          e.preventDefault();
          moved.current = true;
          setFocus(next);
        }}
      >
        <thead>
          <tr>
            {days.slice(0, 7).map((day) => (
              <th key={day.getDay()} scope="col">
                {weekday.format(day)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 6 }, (_, week) => (
            <tr key={week}>
              {days.slice(week * 7, week * 7 + 7).map((day) => (
                <td key={day.getTime()} aria-selected={sameDay(day, selected)}>
                  <button
                    type="button"
                    tabIndex={sameDay(day, focus) ? 0 : -1}
                    aria-label={full.format(day)}
                    aria-current={sameDay(day, today) ? "date" : undefined}
                    data-outside={day.getMonth() !== month.getMonth() || undefined}
                    data-selected={sameDay(day, selected) || undefined}
                    className="lm-calendar__day"
                    onClick={() => choose(day)}
                  >
                    {day.getDate()}
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 버튼에 고른 날짜를 보이고, 누르면 달력이 뜬다. 고르면 닫히고 포커스는 버튼으로. name 을 주면 form 에 YYYY-MM-DD 로 간다
export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "날짜 고르기",
  locale = "ko",
  today,
  name,
  id,
  disabled,
  className,
}: {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date) => void;
  placeholder?: string;
  locale?: string;
  today?: Date;
  name?: string;
  id?: string;
  disabled?: boolean;
  className?: string;
}) {
  const [own, setOwn] = React.useState(defaultValue);
  const current = value ?? own;
  const [open, setOpen] = React.useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger id={id} disabled={disabled} aria-haspopup="dialog" className={cn("lm-select-trigger lm-date-picker", className)}>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <rect x="2.5" y="3.5" width="11" height="10" rx="2" />
          <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" />
        </svg>
        <span data-placeholder={!current || undefined}>{current ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(current) : placeholder}</span>
      </PopoverTrigger>
      <PopoverContent
        role="dialog"
        aria-label={placeholder}
        className="lm-date-picker__content"
        onOpenAutoFocus={(content) => content.querySelector<HTMLElement>('.lm-calendar__grid [tabindex="0"]')?.focus()}>
        <Calendar
          value={current}
          today={today}
          locale={locale}
          onValueChange={(date) => {
            if (value === undefined) setOwn(date);
            onValueChange?.(date);
            setOpen(false);
          }}
        />
      </PopoverContent>
      {name && <input type="hidden" name={name} value={current ? iso(current) : ""} />}
    </Popover>
  );
}
