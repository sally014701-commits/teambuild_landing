import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Sparkles,
  Users,
  Wand2,
  BadgeCheck,
  Split,
  Shapes,
  X,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLeadSchema, type InsertLead } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import refPattern from "@assets/KakaoTalk_20260204_141709767_1770187114538.png";

const quotes = [
  "팀원들끼리 관심사가 다른 바람에 주제를 하나로 결정하는 게 힘들었어요",
  "아무도 의견 제시를 안해서 아이디에이션하는데 시간이 오래 걸렸다.",
  "랜덤으로 모인 팀이라 역할이 겹치고, 중요한 일은 비어 있더라고요.",
  "팀플 초반에 ‘누가 뭘 하지?’에서 멈춰버려 일정이 계속 밀렸어요.",
];

const keywordPool = [
  "AI",
  "교육",
  "헬스케어",
  "핀테크",
  "환경",
  "디자인",
  "모바일",
  "웹",
  "게임",
  "커뮤니티",
  "데이터",
  "브랜딩",
];

const rolePool = [
  { label: "기획", icon: Wand2 },
  { label: "디자인", icon: Shapes },
  { label: "프론트엔드", icon: Split },
  { label: "백엔드", icon: Users },
];

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-6">{children}</div>;
}

function LeadModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { toast } = useToast();
  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: { name: "", email: "" },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertLead) => {
      await apiRequest("POST", "/api/leads", data);
    },
    onSuccess: () => {
      toast({
        title: "신청 완료!",
        description: "관심을 가져주셔서 감사합니다. 곧 연락드릴게요.",
      });
      form.reset();
      onClose();
    },
    onError: (error: Error) => {
      toast({
        title: "오류 발생",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="glass-strong noise relative w-full max-w-md overflow-hidden rounded-[28px] border-white/40 bg-white/75 p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-black/40 hover:text-black"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black">팀매치 시작하기</h3>
              <p className="mt-2 text-sm text-black/60">
                이름과 이메일을 남겨주시면 서비스 런칭 시 가장 먼저 알려드려요.
              </p>
            </div>
            <form
              onSubmit={form.handleSubmit((data) => mutation.mutate(data))}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-black/60 ml-1">이름</label>
                <Input
                  {...form.register("name")}
                  placeholder="이름을 입력해주세요"
                  className="rounded-2xl border-black/10 bg-white/50 focus:border-black/20 focus:ring-0"
                />
                {form.formState.errors.name && (
                  <p className="text-[11px] text-destructive ml-1">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-black/60 ml-1">이메일</label>
                <Input
                  {...form.register("email")}
                  placeholder="example@email.com"
                  className="rounded-2xl border-black/10 bg-white/50 focus:border-black/20 focus:ring-0"
                />
                {form.formState.errors.email && (
                  <p className="text-[11px] text-destructive ml-1">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>
              <Button
                disabled={mutation.isPending}
                className="w-full mt-4 h-12 rounded-2xl bg-black text-white shadow-sm hover:bg-black/90 disabled:opacity-70"
              >
                {mutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}
                신청하기
              </Button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function GlassCard({
  children,
  className,
  testId,
}: {
  children: React.ReactNode;
  className?: string;
  testId: string;
}) {
  return (
    <Card
      data-testid={testId}
      className={cx(
        "glass noise shine rounded-[24px] border-white/40 bg-white/40 p-6 shadow-[0_30px_120px_rgba(0,0,0,0.08)]",
        className,
      )}
    >
      {children}
    </Card>
  );
}

function Pill({
  children,
  active,
  onClick,
  testId,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  testId: string;
}) {
  return (
    <button
      data-testid={testId}
      onClick={onClick}
      className={cx(
        "glass group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
        "hover:scale-[1.02] active:scale-[0.98]",
        active
          ? "border-black/10 bg-white/60 text-black"
          : "border-black/5 bg-white/35 text-black/70",
      )}
      type="button"
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-black/20 group-hover:bg-black/30" />
      {children}
    </button>
  );
}

function Nav({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <div className="sticky top-0 z-40 border-b border-black/5 bg-white/70 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a
            data-testid="link-home"
            href="#top"
            className="inline-flex items-center gap-2 font-semibold tracking-tight text-black"
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl border border-black/10 bg-white/70 shadow-sm">
              <Sparkles className="h-4 w-4" strokeWidth={2.2} />
            </span>
            팀매치
            <Badge
              data-testid="badge-alpha"
              className="ml-2 rounded-full border border-black/10 bg-white/60 px-2 py-0.5 text-[11px] font-semibold text-black/70"
            >
              alpha
            </Badge>
          </a>

          <div className="hidden items-center gap-2 md:flex">
            <a
              data-testid="link-problem"
              href="#problem"
              className="rounded-full px-3 py-2 text-sm text-black/70 transition hover:bg-black/5 hover:text-black"
            >
              문제
            </a>
            <a
              data-testid="link-solution"
              href="#solution"
              className="rounded-full px-3 py-2 text-sm text-black/70 transition hover:bg-black/5 hover:text-black"
            >
              솔루션
            </a>
            <a
              data-testid="link-effect"
              href="#effect"
              className="rounded-full px-3 py-2 text-sm text-black/70 transition hover:bg-black/5 hover:text-black"
            >
              기대효과
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Button
              data-testid="button-cta-top"
              onClick={onOpenModal}
              className="rounded-full bg-black px-4 text-white shadow-sm hover:bg-black/90"
            >
              데모 보기
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}

function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="soft-glow">
        <div className="pointer-events-none absolute inset-0 hero-pattern opacity-40" />
        <div
          className="pointer-events-none absolute -right-10 top-20 hidden h-[420px] w-[720px] rotate-6 opacity-70 md:block"
          style={{
            backgroundImage: `url(${refPattern})`,
            backgroundRepeat: "repeat",
            backgroundSize: "520px auto",
            maskImage:
              "radial-gradient(closest-side at 55% 40%, rgba(0,0,0,1) 0%, rgba(0,0,0,.95) 25%, rgba(0,0,0,0) 70%)",
            WebkitMaskImage:
              "radial-gradient(closest-side at 55% 40%, rgba(0,0,0,1) 0%, rgba(0,0,0,.95) 25%, rgba(0,0,0,0) 70%)",
          }}
        />

        <Container>
          <div className="grid items-center gap-10 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  data-testid="badge-tagline"
                  className="glass rounded-full border-black/10 bg-white/50 px-3 py-1 text-xs font-semibold text-black/65"
                >
                  랜덤 매칭의 반대편
                </Badge>
                <Badge
                  data-testid="badge-tagline-2"
                  className="glass rounded-full border-black/10 bg-white/40 px-3 py-1 text-xs font-semibold text-black/60"
                >
                  역할·관심사 기반 팀빌딩
                </Badge>
              </div>

              <h1
                data-testid="text-hero-title"
                className="mt-5 text-balance text-4xl font-semibold tracking-tight text-black md:text-6xl"
                style={{ letterSpacing: "-0.03em" }}
              >
                팀플 실패의 원인은
                <span className="block">
                  <span className="text-black">‘사람’</span>이 아니라
                  <span className="text-black"> ‘매칭 방식’</span>입니다.
                </span>
              </h1>

              <p
                data-testid="text-hero-subtitle"
                className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-black/70 md:text-lg"
              >
                팀매치는 <b className="text-black/85">역할 우선순위</b>와
                <b className="text-black/85"> 관심 키워드</b>로 팀을 설계해,
                시작부터 합이 맞는 팀을 만듭니다.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  data-testid="button-cta-hero"
                  onClick={onOpenModal}
                  className="h-11 rounded-full bg-black px-6 text-white shadow-sm hover:bg-black/90"
                >
                  팀매치로 시작하기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <a
                  data-testid="link-see-how"
                  href="#solution"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-black/10 bg-white/60 px-6 text-sm font-semibold text-black/75 backdrop-blur transition hover:bg-white/80"
                >
                  어떻게 작동하나요?
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-black/60">
                <div
                  data-testid="text-hero-metric-1"
                  className="inline-flex items-center gap-2"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-black/10 bg-white/50">
                    <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  역할 겹침 최소화
                </div>
                <div className="h-4 w-px bg-black/10" />
                <div
                  data-testid="text-hero-metric-2"
                  className="inline-flex items-center gap-2"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-black/10 bg-white/50">
                    <Users className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  관심사 정렬
                </div>
                <div className="h-4 w-px bg-black/10" />
                <div
                  data-testid="text-hero-metric-3"
                  className="inline-flex items-center gap-2"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-black/10 bg-white/50">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  빠른 합의
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative"
            >
              <GlassCard testId="card-hero-preview" className="p-5 md:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-black/30" />
                    <div className="h-2 w-2 rounded-full bg-black/20" />
                    <div className="h-2 w-2 rounded-full bg-black/15" />
                  </div>
                  <div className="text-xs font-semibold text-black/55">팀매치 데모</div>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <div className="text-xs font-semibold text-black/55">역할 우선순위</div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {rolePool.map((r, i) => (
                        <div
                          key={r.label}
                          data-testid={`chip-role-${i}`}
                          className={cx(
                            "glass flex items-center gap-2 rounded-2xl border-black/10 bg-white/50 px-3 py-3",
                            i === 0 && "border-black/15 bg-white/65",
                          )}
                        >
                          <r.icon className="h-4 w-4 text-black/70" strokeWidth={2.2} />
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-black/80">
                              {r.label}
                            </div>
                            <div className="text-[11px] text-black/55">
                              {i === 0 ? "1순위" : i === 1 ? "2순위" : "선택"}
                            </div>
                          </div>
                          {i < 2 && (
                            <span className="rounded-full bg-black/5 px-2 py-1 text-[11px] font-semibold text-black/55">
                              우선
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-semibold text-black/55">관심 키워드</div>
                      <div className="text-[11px] font-semibold text-black/45">
                        3개 선택
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {keywordPool.slice(0, 9).map((k, i) => (
                        <span
                          key={k}
                          data-testid={`tag-keyword-${k}`}
                          className={cx(
                            "glass inline-flex items-center rounded-full border-black/10 bg-white/45 px-3 py-1 text-xs font-semibold",
                            i % 4 === 0 && "bg-white/65",
                          )}
                        >
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="glass flex items-center justify-between rounded-2xl border-black/10 bg-white/55 px-4 py-4">
                    <div>
                      <div className="text-sm font-semibold text-black/80">
                        팀 추천 결과
                      </div>
                      <div className="text-xs text-black/55">
                        역할이 고르게 분배되고 관심사가 겹치는 팀
                      </div>
                    </div>
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-black text-white shadow-sm">
                      <Sparkles className="h-5 w-5" strokeWidth={2.2} />
                    </div>
                  </div>
                </div>
              </GlassCard>

              <div className="pointer-events-none absolute -bottom-6 -left-6 h-24 w-24 rounded-[28px] bg-white/60 blur-0" />
              <div className="pointer-events-none absolute -top-8 -right-10 h-32 w-32 rounded-full bg-white/50 blur-[2px]" />
            </motion.div>
          </div>
        </Container>
      </div>
    </section>
  );
}

function Problem() {
  const [idx, setIdx] = useState(0);

  const activeQuote = quotes[idx % quotes.length];

  return (
    <section id="problem" className="py-16 md:py-20">
      <Container>
        <div className="grid items-start gap-10 md:grid-cols-[0.95fr_1.05fr]">
          <div>
            <div className="flex items-center gap-2">
              <Badge
                data-testid="badge-problem"
                className="glass rounded-full border-black/10 bg-white/50 px-3 py-1 text-xs font-semibold text-black/65"
              >
                Problem
              </Badge>
              <span
                data-testid="text-problem-lead"
                className="text-sm font-semibold text-black/55"
              >
                랜덤 배정이 만드는 ‘침묵’과 ‘충돌’
              </span>
            </div>

            <h2
              data-testid="text-problem-title"
              className="mt-4 text-3xl font-semibold tracking-tight text-black md:text-4xl"
              style={{ letterSpacing: "-0.02em" }}
            >
              팀플이 어려운 이유는
              <span className="block text-black/80">사람이 아니라 구조입니다.</span>
            </h2>

            <p
              data-testid="text-problem-desc"
              className="mt-4 max-w-md text-pretty text-base leading-relaxed text-black/70"
            >
              랜덤 매칭은 역할 공백과 관심사 불일치로 시작부터 에너지를 소모하게 만들어요.
              결국 합의가 늦어지고, 일정은 무너집니다.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {quotes.slice(0, 4).map((q, i) => (
                <Pill
                  key={q}
                  testId={`button-quote-${i}`}
                  active={i === idx}
                  onClick={() => setIdx(i)}
                >
                  인용 {i + 1}
                </Pill>
              ))}
            </div>

            <div
              data-testid="text-problem-point"
              className="mt-6 rounded-2xl border border-black/10 bg-white/60 p-4 text-sm leading-relaxed text-black/70 backdrop-blur"
            >
              <b className="text-black/85">핵심:</b> 팀플 실패의 원인은 ‘사람’이 아니라
              <b className="text-black/85"> 매칭 방식</b>입니다.
            </div>
          </div>

          <GlassCard testId="card-quote" className="p-7 md:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div
                  data-testid="text-quote-label"
                  className="text-xs font-semibold uppercase tracking-wider text-black/45"
                >
                  Student voice
                </div>
                <div
                  data-testid="text-quote"
                  className="mt-3 text-pretty text-xl font-semibold leading-relaxed text-black"
                  style={{ letterSpacing: "-0.01em" }}
                >
                  “{activeQuote}”
                </div>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-black/5">
                <Sparkles className="h-5 w-5 text-black/70" strokeWidth={2.2} />
              </div>
            </div>

            <div className="mt-8 grid gap-3 md:grid-cols-3">
              {["관심사 불일치", "의견 침묵", "역할 겹침"].map((t, i) => (
                <div
                  key={t}
                  data-testid={`card-symptom-${i}`}
                  className="glass rounded-2xl border-black/10 bg-white/45 p-4"
                >
                  <div className="text-sm font-semibold text-black/80">{t}</div>
                  <div className="mt-1 text-xs leading-relaxed text-black/55">
                    시작이 흔들리면 끝까지 흔들려요.
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </Container>
    </section>
  );
}

function Solution({ onOpenModal }: { onOpenModal: () => void }) {
  const [firstRole, setFirstRole] = useState("기획");
  const [secondRole, setSecondRole] = useState("디자인");
  const [selected, setSelected] = useState<string[]>(["AI", "교육", "디자인"]);

  const score = useMemo(() => {
    const roleScore = firstRole !== secondRole ? 40 : 20;
    const keywordScore = Math.min(60, selected.length * 20);
    return roleScore + keywordScore;
  }, [firstRole, secondRole, selected.length]);

  return (
    <section id="solution" className="py-16 md:py-20">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <div>
            <Badge
              data-testid="badge-solution"
              className="glass rounded-full border-black/10 bg-white/50 px-3 py-1 text-xs font-semibold text-black/65"
            >
              Solution
            </Badge>
            <h2
              data-testid="text-solution-title"
              className="mt-4 text-3xl font-semibold tracking-tight text-black md:text-4xl"
              style={{ letterSpacing: "-0.02em" }}
            >
              성공하는 팀을 만드는 웹 기반 팀빌딩
            </h2>
            <p
              data-testid="text-solution-desc"
              className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-black/70"
            >
              구성원들이 “잘할 수 있는 역할”과 “관심 키워드”를 미리 선택하면, 팀매치가
              균등한 역할 분배와 관심사 정렬을 동시에 만족하는 팀을 추천합니다.
            </p>
          </div>

          <div className="hidden md:block">
            <div
              data-testid="text-solution-meter"
              className="glass rounded-2xl border-black/10 bg-white/50 px-4 py-3"
            >
              <div className="text-xs font-semibold text-black/55">팀 적합도(데모)</div>
              <div className="mt-1 flex items-baseline gap-2">
                <div className="text-2xl font-semibold tracking-tight text-black">
                  {score}
                </div>
                <div className="text-xs font-semibold text-black/45">/ 100</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <GlassCard testId="card-feature-1" className="p-7 md:p-8">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-black text-white shadow-sm">
                <Split className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <div className="flex-1">
                <h3
                  data-testid="text-feature1-title"
                  className="text-lg font-semibold tracking-tight text-black"
                >
                  기능 1. 역할 우선순위 설정
                </h3>
                <p
                  data-testid="text-feature1-desc"
                  className="mt-2 text-sm leading-relaxed text-black/70"
                >
                  각자가 <b className="text-black/85">1순위 / 2순위</b>로 잘할 수 있는
                  역할을 선택합니다. 팀매치는 역할이 겹치지 않게 분배해 공백을 줄입니다.
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="glass rounded-2xl border-black/10 bg-white/45 p-4">
                    <div className="text-xs font-semibold text-black/55">1순위</div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {rolePool.map((r) => (
                        <button
                          key={r.label}
                          data-testid={`button-firstrole-${r.label}`}
                          onClick={() => setFirstRole(r.label)}
                          className={cx(
                            "glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold transition",
                            firstRole === r.label
                              ? "border-black/15 bg-white/75 text-black"
                              : "border-black/10 bg-white/45 text-black/70 hover:bg-white/60",
                          )}
                          type="button"
                        >
                          <r.icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="glass rounded-2xl border-black/10 bg-white/45 p-4">
                    <div className="text-xs font-semibold text-black/55">2순위</div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {rolePool.map((r) => (
                        <button
                          key={r.label}
                          data-testid={`button-secondrole-${r.label}`}
                          onClick={() => setSecondRole(r.label)}
                          className={cx(
                            "glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold transition",
                            secondRole === r.label
                              ? "border-black/15 bg-white/75 text-black"
                              : "border-black/10 bg-white/45 text-black/70 hover:bg-white/60",
                          )}
                          type="button"
                        >
                          <r.icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard testId="card-feature-2" className="p-7 md:p-8">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-black text-white shadow-sm">
                <Shapes className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <div className="flex-1">
                <h3
                  data-testid="text-feature2-title"
                  className="text-lg font-semibold tracking-tight text-black"
                >
                  기능 2. 관심 키워드 선택
                </h3>
                <p
                  data-testid="text-feature2-desc"
                  className="mt-2 text-sm leading-relaxed text-black/70"
                >
                  개인 키워드(또는 조교가 제시한 키워드) 중 여러 개를 선택해 팀의 주제
                  합의를 빠르게 만듭니다.
                </p>

                <div className="mt-5">
                  <div className="text-xs font-semibold text-black/55">
                    키워드 선택 (최대 5개)
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {keywordPool.map((k) => {
                      const isOn = selected.includes(k);
                      const disabled = !isOn && selected.length >= 5;
                      return (
                        <button
                          key={k}
                          data-testid={`button-keyword-${k}`}
                          onClick={() => {
                            setSelected((prev) =>
                              prev.includes(k)
                                ? prev.filter((x) => x !== k)
                                : prev.length >= 5
                                  ? prev
                                  : [...prev, k],
                            );
                          }}
                          disabled={disabled}
                          className={cx(
                            "glass inline-flex items-center rounded-full border-black/10 px-3 py-1 text-xs font-semibold transition",
                            isOn
                              ? "bg-white/80 text-black"
                              : "bg-white/45 text-black/65 hover:bg-white/60",
                            disabled && "opacity-40",
                          )}
                          type="button"
                        >
                          {isOn && <Check className="mr-1 h-3.5 w-3.5" strokeWidth={2.2} />}
                          {k}
                        </button>
                      );
                    })}
                  </div>
                  <div
                    data-testid="text-selected-count"
                    className="mt-3 text-xs font-semibold text-black/45"
                  >
                    선택됨: {selected.length}개
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="mt-6">
          <GlassCard testId="card-recommend" className="p-6 md:p-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div
                  data-testid="text-recommend-title"
                  className="text-lg font-semibold tracking-tight text-black"
                >
                  추천 팀이 이렇게 달라집니다
                </div>
                <div
                  data-testid="text-recommend-desc"
                  className="mt-2 max-w-2xl text-sm leading-relaxed text-black/70"
                >
                  역할이 고르게 분배되고, 관심 키워드가 겹치는 사람들끼리 매칭되어
                  아이디에이션과 실행이 동시에 빨라집니다.
                </div>
              </div>

              <Button
                data-testid="button-cta-solution"
                onClick={onOpenModal}
                className="h-11 rounded-full bg-black px-6 text-white shadow-sm hover:bg-black/90"
              >
                팀 추천 받아보기
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </GlassCard>
        </div>
      </Container>
    </section>
  );
}

function Effect({ onOpenModal }: { onOpenModal: () => void }) {
  const effects = [
    {
      title: "역할 분배의 균등",
      desc: "역할 우선순위를 기반으로 팀 내 공백과 중복을 줄입니다.",
    },
    {
      title: "관심 분야가 맞는 팀",
      desc: "키워드가 겹치는 팀이라 주제 합의가 빠르고 방향성이 선명해집니다.",
    },
    {
      title: "협업 효율 증대",
      desc: "초반 합의 시간이 줄어들어 일정·품질·몰입도가 함께 올라갑니다.",
    },
  ];

  return (
    <section id="effect" className="py-16 md:py-20">
      <Container>
        <div className="grid items-end gap-8 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Badge
              data-testid="badge-effect"
              className="glass rounded-full border-black/10 bg-white/50 px-3 py-1 text-xs font-semibold text-black/65"
            >
              Impact
            </Badge>
            <h2
              data-testid="text-effect-title"
              className="mt-4 text-3xl font-semibold tracking-tight text-black md:text-4xl"
              style={{ letterSpacing: "-0.02em" }}
            >
              팀매치가 만드는 변화
            </h2>
            <p
              data-testid="text-effect-desc"
              className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-black/70"
            >
              ‘잘하는 일’과 ‘하고 싶은 일’을 기반으로 시작하면,
              팀은 처음부터 같은 방향을 보게 됩니다.
            </p>
          </div>

          <div className="glass rounded-3xl border-black/10 bg-white/50 p-5 md:p-6">
            <div className="text-xs font-semibold text-black/55">한 줄 요약</div>
            <div
              data-testid="text-effect-summary"
              className="mt-2 text-pretty text-lg font-semibold leading-relaxed text-black"
            >
              랜덤이 아니라 설계된 매칭으로,
              <span className="text-black/80">팀플의 시작을 바꿉니다.</span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {effects.map((e, i) => (
            <GlassCard
              key={e.title}
              testId={`card-effect-${i}`}
              className="p-7 md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div
                    data-testid={`text-effect-card-title-${i}`}
                    className="text-lg font-semibold tracking-tight text-black"
                  >
                    {e.title}
                  </div>
                  <div
                    data-testid={`text-effect-card-desc-${i}`}
                    className="mt-2 text-sm leading-relaxed text-black/70"
                  >
                    {e.desc}
                  </div>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-black text-white shadow-sm">
                  <Check className="h-5 w-5" strokeWidth={2.2} />
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="mt-10">
          <div className="glass-strong noise relative overflow-hidden rounded-[28px] border-black/10 bg-white/55 p-7 md:p-10">
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage: `url(${refPattern})`,
                backgroundRepeat: "repeat",
                backgroundSize: "520px auto",
                maskImage:
                  "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,.65) 25%, rgba(0,0,0,.65) 75%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,.65) 25%, rgba(0,0,0,.65) 75%, rgba(0,0,0,0) 100%)",
              }}
            />
            <div className="relative">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <div
                    data-testid="text-cta-title"
                    className="text-2xl font-semibold tracking-tight text-black md:text-3xl"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    이제 팀플을 ‘운’에 맡기지 마세요.
                  </div>
                  <div
                    data-testid="text-cta-desc"
                    className="mt-3 max-w-2xl text-sm leading-relaxed text-black/70"
                  >
                    역할·관심사 기반으로, 빠른 합의와 균등한 실행력을 가진 팀을 만들어보세요.
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    data-testid="button-cta-bottom"
                    onClick={onOpenModal}
                    className="h-11 rounded-full bg-black px-6 text-white shadow-sm hover:bg-black/90"
                  >
                    지금 시작하기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <a
                    data-testid="link-contact"
                    href="#"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-black/10 bg-white/60 px-6 text-sm font-semibold text-black/75 backdrop-blur transition hover:bg-white/80"
                  >
                    문의하기
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-black/55">
                {["역할 균등", "관심사 정렬", "협업 효율"].map((t) => (
                  <span
                    key={t}
                    data-testid={`badge-cta-${t}`}
                    className="glass inline-flex items-center rounded-full border-black/10 bg-white/45 px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white/70 backdrop-blur-xl">
      <Container>
        <div className="flex flex-col gap-3 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-2xl border border-black/10 bg-white/70 shadow-sm">
              <Sparkles className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <div>
              <div
                data-testid="text-footer-brand"
                className="text-sm font-semibold tracking-tight text-black"
              >
                팀매치
              </div>
              <div
                data-testid="text-footer-tagline"
                className="text-xs text-black/55"
              >
                성공하는 팀을 만드는 팀빌딩
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-black/60">
            <a
              data-testid="link-footer-problem"
              href="#problem"
              className="hover:text-black"
            >
              문제
            </a>
            <a
              data-testid="link-footer-solution"
              href="#solution"
              className="hover:text-black"
            >
              솔루션
            </a>
            <a
              data-testid="link-footer-effect"
              href="#effect"
              className="hover:text-black"
            >
              기대효과
            </a>
          </div>

          <div
            data-testid="text-footer-copy"
            className="text-xs text-black/45"
          >
            © {new Date().getFullYear()} TeamMatch. All rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default function Landing() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div data-testid="page-landing" className="min-h-dvh bg-white">
      <Nav onOpenModal={() => setIsModalOpen(true)} />
      <main>
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <Problem />
        <Solution onOpenModal={() => setIsModalOpen(true)} />
        <Effect onOpenModal={() => setIsModalOpen(true)} />
      </main>
      <Footer />
      <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
