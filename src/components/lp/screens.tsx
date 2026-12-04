import { cn } from "@/lib/utils";
import demoVideo from "@/assets/sistema-demo.mp4.asset.json";
import demoPoster from "@/assets/sistema-demo-poster.jpg.asset.json";
import atendimentos from "@/assets/tela-atendimentos.jpg.asset.json";
import relatorio from "@/assets/tela-relatorio.jpg.asset.json";
import telefonia from "@/assets/tela-telefonia.jpg.asset.json";
import agendar from "@/assets/tela-agendar.jpg.asset.json";
import cobranca from "@/assets/tela-cobranca.jpg.asset.json";
import celular from "@/assets/celular-ia.png.asset.json";

/* Telas reais do sistema Nettcom Clinic (extraídas do site do cliente). */

export function AppFrame({
  children,
  className,
  url = "app.clinic.nettcom.io",
}: {
  children: React.ReactNode;
  className?: string | undefined;
  url?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-float",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2">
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

const screens = {
  atendimentos: {
    src: atendimentos.url,
    alt: "Tela de atendimentos com conversas do WhatsApp integradas",
    url: "app.clinic.nettcom.io/conversas",
    w: 1920,
    h: 914,
  },
  relatorio: {
    src: relatorio.url,
    alt: "Relatório geral com agendamentos, chamadas e receita",
    url: "app.clinic.nettcom.io/relatorios",
    w: 1920,
    h: 914,
  },
  telefonia: {
    src: telefonia.url,
    alt: "Histórico de chamadas da telefonia com resumos por IA",
    url: "app.clinic.nettcom.io/telefonia",
    w: 1920,
    h: 914,
  },
} as const;

export function Screen({
  name,
  className,
}: {
  name: keyof typeof screens;
  className?: string | undefined;
}) {
  const s = screens[name];
  return (
    <AppFrame url={s.url} className={className}>
      <img
        src={s.src}
        alt={s.alt}
        width={s.w}
        height={s.h}
        loading="lazy"
        className="block h-auto w-full"
      />
    </AppFrame>
  );
}

const modals = {
  agendar: {
    src: agendar.url,
    alt: "Janela de agendamento de consulta por especialidade e profissional",
  },
  cobranca: { src: cobranca.url, alt: "Janela de cobrança e pagamento da consulta" },
} as const;

export function ModalShot({
  name,
  className,
}: {
  name: keyof typeof modals;
  className?: string | undefined;
}) {
  const m = modals[name];
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-float",
        className,
      )}
    >
      <img
        src={m.src}
        alt={m.alt}
        width={730}
        height={869}
        loading="lazy"
        className="block h-auto w-full"
      />
    </div>
  );
}

export function DemoVideo({ className }: { className?: string | undefined }) {
  return (
    <AppFrame url="app.clinic.nettcom.io/conversas" className={className}>
      <video
        src={demoVideo.url}
        poster={demoPoster.url}
        controls
        preload="metadata"
        playsInline
        aria-label="Demonstração da Nettcom Clinic"
        width={1600}
        height={762}
        className="block h-auto w-full"
      />
    </AppFrame>
  );
}

export function PhoneShot({ className }: { className?: string | undefined }) {
  return (
    <img
      src={celular.url}
      alt="Paciente conversando com a IA da clínica pelo WhatsApp"
      width={598}
      height={1089}
      loading="lazy"
      className={cn("h-auto drop-shadow-2xl", className)}
    />
  );
}
