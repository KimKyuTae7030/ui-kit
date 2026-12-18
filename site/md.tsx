// AI 안내 파일(ai/*.md)을 사이트에 그대로 보이는 작은 마크다운 그리기 — 사람과 AI가 같은 글을 본다
// 다루는 것: ## ### 제목, 문단, - · 1. 목록, | 표 |, ``` 코드, `코드` · **굵게**. 맨 앞 frontmatter 와 # 제목은 건너뛴다
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function inline(text: string): ReactNode[] {
  return text
    .split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, i) => {
      if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
      if (part.startsWith("**")) {
        const bold = part.slice(2, -2);
        return bold === "lint" ? (
          <Badge key={i} variant="outline">
            lint
          </Badge>
        ) : (
          <b key={i}>{bold}</b>
        );
      }
      return part;
    });
}

const slug = (text: string) => text.replace(/[`*]/g, "").trim().replace(/\s+/g, "-");

export function Markdown({ source }: { source: string }) {
  const lines = source.replace(/^---\n[\s\S]*?\n---\n/, "").split("\n");
  const out: ReactNode[] = [];
  let i = 0;
  const take = (test: (line: string) => boolean) => {
    const block: string[] = [];
    while (i < lines.length && test(lines[i])) block.push(lines[i++]);
    return block;
  };

  while (i < lines.length) {
    const line = lines[i];
    const key = i;
    if (!line.trim() || line.startsWith("# ")) {
      i++;
    } else if (line.startsWith("```")) {
      const end = lines.indexOf("```", i + 1);
      out.push(
        <pre key={key} className="md-pre">
          <code>{lines.slice(i + 1, end).join("\n")}</code>
        </pre>,
      );
      i = end + 1;
    } else if (/^#{2,3} /.test(line)) {
      const text = line.replace(/^#+ /, "");
      out.push(line.startsWith("## ") ? <h2 key={key} id={slug(text)}>{inline(text)}</h2> : <h3 key={key} id={slug(text)}>{inline(text)}</h3>);
      i++;
    } else if (line.startsWith("|")) {
      const [head, , ...rows] = take((l) => l.startsWith("|")).map((l) => l.slice(1, -1).split("|").map((c) => c.trim()));
      out.push(
        <Table key={key}>
          <TableHeader>
            <TableRow>
              {head.map((c) => (
                <TableHead key={c}>{inline(c)}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, r) => (
              <TableRow key={r}>
                {row.map((c, j) => (
                  <TableCell key={j}>{inline(c)}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>,
      );
    } else if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d/.test(line);
      const items = take((l) => /^(- |\d+\. )/.test(l)).map((l) => l.replace(/^(- |\d+\. )/, ""));
      const List = ordered ? "ol" : "ul";
      out.push(
        <List key={key} className="md-list">
          {items.map((item, j) => (
            <li key={j}>{inline(item)}</li>
          ))}
        </List>,
      );
    } else {
      const paragraph = take((l) => !!l.trim() && !/^(#|```|\||- |\d+\. )/.test(l));
      out.push(<p key={key}>{inline(paragraph.join(" "))}</p>);
    }
  }
  return <div className="md">{out}</div>;
}
