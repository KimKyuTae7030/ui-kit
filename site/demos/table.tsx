import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const props = [
  { component: "Table", name: "...props", type: "table 속성", default: "", description: "가로로 넘치면 바깥 틀이 넘깁니다. 나머지 부품은 thead · tbody · tr · th · td · caption 그대로" },
];

const rows = [
  { name: "로그인 화면 다듬기", owner: "하늘", status: "진행 중" },
  { name: "토큰 이름 정리", owner: "민준", status: "완료" },
  { name: "다크 테마 대비 점검", owner: "서연", status: "지연" },
];

/** 작업 목록 — 넓으면 바깥 틀이 가로로 넘깁니다. 상태 열은 Badge 로 보입니다. */
export function Tasks() {
  return (
    <div style={{ width: 460 }}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>작업</TableHead>
            <TableHead>담당</TableHead>
            <TableHead>상태</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.owner}</TableCell>
              <TableCell>
                <Badge variant={row.status === "지연" ? "destructive" : row.status === "완료" ? "secondary" : "default"}>
                  {row.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableCaption>이번 주 작업 3개</TableCaption>
      </Table>
    </div>
  );
}
