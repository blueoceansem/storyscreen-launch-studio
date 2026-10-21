import type { ReactNode } from "react";
import {
  CalendarDays,
  MessageCircle,
  Users,
  FileText,
  Wallet,
  Monitor,
  Package,
  Search,
  Bell,
  Sparkles,
  Mic,
  CheckCheck,
  Volume2,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* Ilustrações da interface do sistema (substituíveis pelas telas reais). */

export function AppFrame({
  children,
  className,
  url = "app.nettcom.com.br",
}: {
  children: ReactNode;
  className?: string | undefined;
  url?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-float",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-destructive/70" />
        <span className="size-2.5 rounded-full bg-warning/80" />
        <span className="size-2.5 rounded-full bg-success/80" />
        <div className="ml-3 flex-1 truncate rounded-md bg-muted px-3 py-1 text-[10px] text-muted-foreground">
          {url}
        </div>
      </div>
      {children}
    </div>
  );
}

const nav = [
  { icon: CalendarDays, label: "Agenda" },
  { icon: MessageCircle, label: "Atendimento" },
  { icon: Users, label: "Pacientes" },
  { icon: FileText, label: "Prontuário" },
  { icon: Wallet, label: "Financeiro" },
  { icon: Monitor, label: "Painel" },
  { icon: Package, label: "Estoque" },
];

function Sidebar({ active = 0 }: { active?: number }) {
  return (
    <aside className="hidden w-40 shrink-0 flex-col gap-1 border-r border-border bg-surface p-3 sm:flex">
      <div className="mb-3 flex items-center gap-2 px-2">
        <div className="grid size-6 place-items-center rounded-md bg-gradient-brand text-[10px] font-semibold text-primary-foreground">
          N
        </div>
        <span className="text-xs font-semibold">Nettcom</span>
      </div>
      {nav.map((n, i) => (
        <div
          key={n.label}
          className={cn(
            "flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px]",
            i === active ? "bg-accent text-accent-foreground font-semibold" : "text-muted-foreground",
          )}
        >
          <n.icon className="size-3.5" />
          {n.label}
        </div>
      ))}
    </aside>
  );
}

const appts = [
  { t: "08:00", n: "Mariana Costa", p: "Dra. Helena · Sala 1", s: "Check-in", c: "bg-success/15 text-success" },
  { t: "08:30", n: "Rafael Lima", p: "Dr. André · Sala 2", s: "Confirmado", c: "bg-primary/15 text-primary" },
  { t: "09:00", n: "Juliana Alves", p: "Dra. Helena · Sala 1", s: "Aguardando", c: "bg-warning/20 text-warning" },
  { t: "09:30", n: "Pedro Santos", p: "Dr. Caio · Sala 3", s: "Confirmado", c: "bg-primary/15 text-primary" },
  { t: "10:00", n: "Beatriz Rocha", p: "Dra. Helena · Sala 1", s: "Reagendado", c: "bg-muted text-muted-foreground" },
];

export function DashboardMock({ className }: { className?: string | undefined }) {
  return (
    <AppFrame className={className}>
      <div className="flex min-h-[340px]">
        <Sidebar active={0} />
        <div className="flex-1 p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-muted-foreground">Quarta-feira, 21 de outubro</p>
              <p className="text-sm font-semibold">Agenda do dia</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1.5 rounded-lg border border-border px-2 py-1 text-[10px] text-muted-foreground md:flex">
                <Search className="size-3" /> Buscar paciente
              </div>
              <Bell className="size-4 text-muted-foreground" />
            </div>
          </div>
          <div className="mb-4 grid grid-cols-3 gap-2">
            {[
              { l: "Consultas hoje", v: "32" },
              { l: "Confirmadas", v: "94%" },
              { l: "Check-ins", v: "11" },
            ].map((k) => (
              <div key={k.l} className="rounded-xl border border-border bg-surface p-2.5">
                <p className="text-[9px] text-muted-foreground">{k.l}</p>
                <p className="text-base font-semibold">{k.v}</p>
              </div>
            ))}
          </div>
          <div className="space-y-1.5">
            {appts.map((a) => (
              <div
                key={a.t}
                className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2"
              >
                <span className="w-9 text-[10px] font-semibold text-muted-foreground">{a.t}</span>
                <div className="h-6 w-0.5 rounded bg-primary/60" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold">{a.n}</p>
                  <p className="truncate text-[9px] text-muted-foreground">{a.p}</p>
                </div>
                <span className={cn("rounded-full px-2 py-0.5 text-[9px] font-semibold", a.c)}>
                  {a.s}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppFrame>
  );
}

export function InboxMock({ className }: { className?: string | undefined }) {
  return (
    <AppFrame className={className}>
      <div className="grid min-h-[320px] grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr_140px]">
        <div className="border-r border-border bg-surface p-2">
          {["Mariana Costa", "Rafael Lima", "Juliana Alves", "Pedro Santos"].map((n, i) => (
            <div
              key={n}
              className={cn(
                "mb-1 rounded-lg p-2",
                i === 0 ? "bg-accent text-accent-foreground" : "text-muted-foreground",
              )}
            >
              <p className="truncate text-[10px] font-semibold">{n}</p>
              <p className="truncate text-[9px] opacity-80">
                {i === 0 ? "Tem horário amanhã?" : "Obrigado!"}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-col p-3">
          <div className="mb-3 flex items-center gap-2 border-b border-border pb-2">
            <MessageCircle className="size-3.5 text-success" />
            <p className="text-[11px] font-semibold">Mariana Costa</p>
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="max-w-[80%] rounded-xl rounded-tl-sm bg-muted px-3 py-2 text-[10px]">
              Oi! Tem horário amanhã com a Dra. Helena?
            </div>
            <div className="ml-auto max-w-[80%] rounded-xl rounded-tr-sm bg-primary px-3 py-2 text-[10px] text-primary-foreground">
              Temos às 09:00 ou 14:30. Qual prefere?
              <CheckCheck className="ml-1 inline size-3" />
            </div>
            <div className="max-w-[80%] rounded-xl rounded-tl-sm bg-muted px-3 py-2 text-[10px]">
              09:00, por favor 🙂
            </div>
            <div className="ml-auto flex max-w-[85%] items-center gap-1.5 rounded-xl border border-primary/40 bg-accent px-3 py-2 text-[10px] text-accent-foreground">
              <Sparkles className="size-3" /> Agendamento confirmado · 09:00
            </div>
          </div>
        </div>
        <div className="hidden border-l border-border bg-surface p-3 sm:block">
          <p className="mb-2 text-[10px] font-semibold">Ficha do paciente</p>
          {[
            ["Última consulta", "12/09"],
            ["Convênio", "Unimed"],
            ["Pagamentos", "Em dia"],
            ["Preferência", "Manhã"],
          ].map(([k, v]) => (
            <div key={k} className="mb-2">
              <p className="text-[9px] text-muted-foreground">{k}</p>
              <p className="text-[10px] font-semibold">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </AppFrame>
  );
}

export function TranscriptionMock({ className }: { className?: string | undefined }) {
  return (
    <AppFrame className={className}>
      <div className="flex min-h-[320px]">
        <Sidebar active={3} />
        <div className="flex-1 space-y-3 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Consulta · Mariana Costa</p>
            <span className="flex items-center gap-1.5 rounded-full bg-destructive/15 px-2 py-0.5 text-[9px] font-semibold text-destructive">
              <span className="size-1.5 animate-pulse rounded-full bg-destructive" /> Gravando 12:48
            </span>
          </div>
          <div className="flex h-10 items-center gap-[3px] rounded-xl border border-border bg-surface px-3">
            <Mic className="mr-2 size-3.5 text-primary" />
            {Array.from({ length: 42 }).map((_, i) => (
              <span
                key={i}
                className="w-[3px] rounded-full bg-primary/70"
                style={{ height: `${Math.round(20 + Math.abs(Math.sin(i * 1.7)) * 70)}%` }}
              />
            ))}
          </div>
          <div className="rounded-xl border border-primary/30 bg-accent/60 p-3">
            <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold text-accent-foreground">
              <Sparkles className="size-3" /> Anamnese estruturada · rascunho para revisão
            </p>
            {[
              ["Queixa principal", "Dor torácica leve aos esforços há 2 semanas."],
              ["Histórico", "Hipertensão controlada. Sem alergias."],
              ["Sugestão CID-10", "R07.4 — Dor torácica, não especificada"],
            ].map(([k, v]) => (
              <div key={k} className="mb-1.5">
                <p className="text-[9px] text-muted-foreground">{k}</p>
                <p className="text-[10px]">{v}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <span className="rounded-lg bg-primary px-3 py-1.5 text-[10px] font-semibold text-primary-foreground">
              Revisar e aprovar
            </span>
            <span className="rounded-lg border border-border px-3 py-1.5 text-[10px] text-muted-foreground">
              Gerar prescrição
            </span>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}

export function CallPanelMock({ className }: { className?: string | undefined }) {
  return (
    <div
      className={cn(
        "dark overflow-hidden rounded-2xl border-4 border-border bg-background p-5 text-foreground shadow-float",
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between text-[10px] text-muted-foreground">
        <span>Recepção · Painel de chamada</span>
        <span>09:02</span>
      </div>
      <div className="rounded-xl bg-gradient-brand p-5 text-primary-foreground">
        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest opacity-80">
          <Volume2 className="size-3" /> Chamando agora
        </p>
        <p className="mt-1 text-2xl font-semibold">Juliana Alves</p>
        <p className="text-sm">Sala 1 · Dra. Helena</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {[
          ["Pedro S.", "Sala 3"],
          ["Rafael L.", "Sala 2"],
        ].map(([n, s]) => (
          <div key={n} className="rounded-lg bg-card p-3">
            <p className="text-xs font-semibold">{n}</p>
            <p className="text-[10px] text-muted-foreground">{s}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FinanceMock({ className }: { className?: string | undefined }) {
  const rows = [
    ["Dra. Helena", "R$ 18.420", 82],
    ["Dr. André", "R$ 12.960", 58],
    ["Dr. Caio", "R$ 9.310", 42],
  ] as const;
  return (
    <AppFrame className={className}>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Fechamento · Outubro</p>
          <span className="flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[9px] font-semibold text-success">
            <TrendingUp className="size-3" /> +12%
          </span>
        </div>
        {rows.map(([n, v, w]) => (
          <div key={n}>
            <div className="mb-1 flex justify-between text-[10px]">
              <span>{n}</span>
              <span className="font-semibold">{v}</span>
            </div>
            <div className="h-1.5 rounded-full bg-muted">
              <div className="h-full rounded-full bg-gradient-brand" style={{ width: `${w}%` }} />
            </div>
          </div>
        ))}
      </div>
    </AppFrame>
  );
}
