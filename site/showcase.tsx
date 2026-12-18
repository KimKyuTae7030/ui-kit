// 첫 화면 '키트로 만든 화면' — 키트 컴포넌트만으로 짠 업무 앱. 그림이 아니라 눌러지는 실제 부품이고, 디자인 · 테마를 바꾸면 전체가 함께 바뀐다
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TASKS = [
  { name: "로그인 화면 다듬기", project: "웹 앱", owner: "하늘", due: "12/18", status: "진행 중" },
  { name: "토큰 이름 정리", project: "디자인 시스템", owner: "민준", due: "12/17", status: "완료" },
  { name: "다크 테마 대비 점검", project: "디자인 시스템", owner: "서연", due: "12/16", status: "지연" },
  { name: "설정 페이지 표 옮기기", project: "관리 도구", owner: "지우", due: "12/20", status: "진행 중" },
  { name: "온보딩 문구 검토", project: "웹 앱", owner: "하늘", due: "12/19", status: "완료" },
];
const VARIANT = { "진행 중": "default", 완료: "secondary", 지연: "destructive" } as const;

export function Showcase() {
  return (
    <div className="app">
      <aside className="app-side">
        <div className="app-brand">
          <span className="brand-mark" />
          Lumen Tasks
        </div>
        <nav className="app-nav">
          <Button variant="secondary" size="sm">
            받은 작업 <Badge variant="outline">3</Badge>
          </Button>
          <Button variant="ghost" size="sm">
            프로젝트
          </Button>
          <Button variant="ghost" size="sm">
            캘린더
          </Button>
          <Button variant="ghost" size="sm">
            팀
          </Button>
        </nav>
        <Separator />
        <div className="app-side-label">프로젝트</div>
        <nav className="app-nav">
          {["디자인 시스템", "웹 앱", "관리 도구"].map((name) => (
            <Button key={name} variant="ghost" size="sm">
              <span className="app-dot" />
              {name}
            </Button>
          ))}
        </nav>
        <div className="app-me">
          <Avatar data-part>
            <AvatarFallback>도윤</AvatarFallback>
          </Avatar>
          <div>
            <b>박도윤</b>
            <span>프론트엔드</span>
          </div>
        </div>
      </aside>

      <div className="app-main">
        <header className="app-top">
          <InputGroup className="app-search" data-part>
            <InputGroupInput placeholder="작업 · 사람 검색" aria-label="작업 · 사람 검색" />
            <InputGroupAddon align="inline-end">
              <Kbd data-part>⌘</Kbd>
              <Kbd>K</Kbd>
            </InputGroupAddon>
          </InputGroup>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" data-part>
                공유
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>링크 복사</DropdownMenuItem>
              <DropdownMenuItem>팀에 보내기</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">공유 끊기</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Avatar>
            <AvatarFallback>도윤</AvatarFallback>
          </Avatar>
        </header>

        <div className="app-body">
          <div className="app-head">
            <div>
              <h3>이번 주 작업</h3>
              <p>12월 셋째 주 · 디자인 시스템 팀</p>
            </div>
            <Button variant="outline" size="sm">
              내보내기
            </Button>
            <Button size="sm" data-part>
              새 작업
            </Button>
          </div>

          <div className="app-stats">
            {[
              ["완료", "8 / 12", 66],
              ["이번 주 마감", "5", 40],
              ["지연", "1", 8],
            ].map(([label, value, percent], i) => (
              <Card key={label} data-part={i === 0 || undefined}>
                <CardHeader>
                  <CardDescription>{label}</CardDescription>
                  <CardTitle>{value}</CardTitle>
                </CardHeader>
                <Progress value={percent as number} aria-label={label as string} data-part={i === 1 || undefined} />
              </Card>
            ))}
          </div>

          <Tabs defaultValue="all">
            <TabsList data-part>
              <TabsTrigger value="all">전체 12</TabsTrigger>
              <TabsTrigger value="doing">진행 중 5</TabsTrigger>
              <TabsTrigger value="done">완료 7</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <Table data-part>
                <TableHeader>
                  <TableRow>
                    <TableHead>작업</TableHead>
                    <TableHead>프로젝트</TableHead>
                    <TableHead>담당</TableHead>
                    <TableHead>마감</TableHead>
                    <TableHead>상태</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {TASKS.map((task) => (
                    <TableRow key={task.name}>
                      <TableCell>{task.name}</TableCell>
                      <TableCell>{task.project}</TableCell>
                      <TableCell>
                        <span className="app-owner">
                          <Avatar>
                            <AvatarFallback>{task.owner}</AvatarFallback>
                          </Avatar>
                          {task.owner}
                        </span>
                      </TableCell>
                      <TableCell>{task.due}</TableCell>
                      <TableCell>
                        <Badge variant={VARIANT[task.status as keyof typeof VARIANT]} data-part={task === TASKS[0] || undefined}>
                          {task.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <aside className="app-panel">
        <Alert data-part>
          <AlertTitle>마감이 하루 남았어요</AlertTitle>
          <AlertDescription>로그인 화면 다듬기 · 12/18</AlertDescription>
        </Alert>
        <Card>
          <CardHeader>
            <CardTitle>알림</CardTitle>
            <CardDescription>바로 반영됩니다.</CardDescription>
          </CardHeader>
          <CardContent className="app-switches">
            <Label>
              새 작업 배정
              <Switch defaultChecked data-part />
            </Label>
            <Label>
              마감 하루 전
              <Switch defaultChecked />
            </Label>
            <Label>
              주간 요약 메일
              <Switch />
            </Label>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>스프린트</CardTitle>
            <CardDescription>12/15 – 12/26</CardDescription>
          </CardHeader>
          <Progress value={58} aria-label="스프린트 진행" />
          <div className="app-sprint">
            <span>58%</span>
            <span>7일 남음</span>
          </div>
        </Card>
      </aside>
    </div>
  );
}
