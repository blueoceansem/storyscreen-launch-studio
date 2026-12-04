import { ArrowDown, ArrowRight, CalendarX, Layers, MessageSquareText, Mic } from "lucide-react";
import { ShinyButton } from "./ShinyButton";
import { DemoVideo, ModalShot, PhoneShot } from "./screens";
import logo from "@/assets/nettcom-clinic-logo.png.asset.json";

export const toForm = "#demonstracao";

export function Logo() {
  return (
    <img
      src={logo.url}
      alt="Nettcom Clinic"
      width={853}
      height={460}
      className="h-12 w-auto dark:brightness-0 dark:invert"
    />
  );
}

export function Header() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <a href="#inicio" aria-label="Início da Nettcom Clinic">
          <Logo />
        </a>
        <nav aria-label="Navegação principal" className="flex gap-5 text-sm font-semibold sm:gap-8">
          <a href="#como-funciona" className="hidden hover:text-primary sm:inline">
            Como funciona
          </a>
          <a href="#planos" className="hover:text-primary">
            Planos e valores
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-background py-8 sm:py-14 lg:py-20">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="bg-section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-[1fr_1.1fr] md:items-center lg:gap-12">
        <div>
          <p className="text-xs font-bold tracking-widest text-primary sm:text-sm">
            GESTÃO E INTELIGÊNCIA ARTIFICIAL
          </p>
          <h1 className="mt-3 max-w-2xl text-[clamp(1.9rem,5vw,3.6rem)] leading-[1.12]">
            Sua clínica pode atender <span className="text-gradient-brand">24h</span> sem
            sobrecarregar sua recepção.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Automatize agendamentos pelo WhatsApp, reduza faltas, agilize prontuários com IA e
            conecte toda a gestão da sua clínica.
          </p>
        </div>
        <DemoVideo className="md:col-start-2 md:row-span-2 md:row-start-1" />
        <div>
          <ShinyButton href="#como-funciona">
            Veja como funciona <ArrowDown className="size-4" />
          </ShinyButton>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Atendimento 24h • Gestão integrada • Inteligência artificial
          </p>
        </div>
      </div>
    </section>
  );
}

const dores = [
  {
    icon: MessageSquareText,
    title: "WhatsApp sobrecarregado",
    text: "Mensagens e agendamentos aguardando respostas.",
  },
  {
    icon: CalendarX,
    title: "Consultas perdidas",
    text: "Horários vazios por falta de confirmação.",
  },
  {
    icon: Mic,
    title: "Prontuários demorados",
    text: "Médicos digitando mesmo após o atendimento.",
  },
  {
    icon: Layers,
    title: "Sistemas desconectados",
    text: "Informações espalhadas e tarefas repetidas.",
  },
];

export function Dores() {
  return (
    <section className="dark bg-background py-12 text-foreground sm:py-16">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="max-w-3xl text-3xl sm:text-4xl">
          Quanto da sua operação ainda depende de trabalho manual?
        </h2>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dores.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-border bg-card p-5">
              <Icon aria-hidden className="mb-3 size-5 text-primary" />
              <h3 className="text-lg">{title}</h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-lg font-semibold">
          Sua equipe não precisa trabalhar mais. Sua operação precisa trabalhar melhor.
        </p>
      </div>
    </section>
  );
}

const etapas = [
  {
    title: "Transforme mensagens em agendamentos.",
    text: "A NIA atende seus pacientes pelo WhatsApp 24h e agenda consultas diretamente no sistema.",
    visual: <PhoneShot className="mx-auto w-44" />,
  },
  {
    title: "Menos faltas. Mais controle da agenda.",
    text: "Automatize lembretes, confirmações, novas tentativas de contato e reagendamentos.",
    visual: <ModalShot name="agendar" className="mx-auto w-full max-w-64" />,
  },
  {
    title: "O médico atende. A IA auxilia no registro.",
    text: "Transforme o áudio da consulta em um registro organizado, pronto para revisão médica.",
    visual: (
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-5">
        <p className="mb-4 text-sm font-semibold text-muted-foreground">
          Fluxo ilustrativo do prontuário
        </p>
        <ol className="grid gap-2">
          {["Áudio da consulta", "Registro organizado pela IA", "Revisão pelo médico"].map(
            (label) => (
              <li key={label} className="rounded-xl bg-accent px-4 py-3 font-medium">
                {label}
              </li>
            ),
          )}
        </ol>
      </div>
    ),
  },
  {
    title: "Atendimento concluído. Financeiro conectado.",
    text: "Controle recebimentos, convênios, fechamentos e repasses por profissional.",
    visual: <ModalShot name="cobranca" className="mx-auto w-full max-w-64" />,
  },
];

export function Solucao() {
  return (
    <section id="como-funciona" className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="max-w-3xl text-3xl sm:text-4xl">
          Do primeiro WhatsApp ao financeiro. Tudo conectado.
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          A inteligência artificial e a gestão da sua clínica trabalhando juntas, em uma única
          plataforma.
        </p>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {etapas.map(({ title, text, visual }, index) => (
            <article
              key={title}
              className="flex flex-col rounded-3xl border border-border bg-card p-5 sm:p-6"
            >
              <h3 className="text-xl">
                <span className="mr-2 text-primary">0{index + 1}.</span>
                {title}
              </h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
              <div className="mt-5 grid flex-1 place-items-center rounded-2xl bg-accent/55 p-4">
                {visual}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7">
          <ShinyButton href={toForm}>
            Quero essa solução na minha clínica <ArrowRight className="size-4 shrink-0" />
          </ShinyButton>
        </div>
      </div>
    </section>
  );
}
