import { motion } from "motion/react";
import {
  ArrowRight,
  MessageSquareText,
  CalendarX,
  Layers,
  FileSpreadsheet,
  Keyboard,
  Calculator,
  FolderSearch,
  TrendingUp,
  MessageCircleWarning,
  CalendarClock,
  Shuffle,
  CalendarDays,
  MessageCircle,
  Users,
  FileText,
  Wallet,
  FileSignature,
  Monitor,
  Package,
  Bot,
  BellRing,
  Mic,
  Sparkles,
  Headset,
  Stethoscope,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { ShinyButton } from "./ShinyButton";
import { LeadForm } from "./LeadForm";
import {
  CallPanelMock,
  DashboardMock,
  FinanceMock,
  InboxMock,
  TranscriptionMock,
} from "./mocks";

export const FORM_ID = "demonstracao";
export const toForm = `#${FORM_ID}`;

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="grid size-8 place-items-center rounded-lg bg-gradient-brand text-sm font-semibold text-primary-foreground">
        N
      </div>
      <span className="text-lg font-semibold tracking-tight">
        Nettcom <span className="font-normal text-muted-foreground">Clínicas</span>
      </span>
    </div>
  );
}

export function Header() {
  return (
    <header className="dark fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 text-foreground backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Logo />
        <ShinyButton href={toForm} className="!px-5 !py-2.5 text-sm">
          Agendar demonstração
        </ShinyButton>
      </div>
    </header>
  );
}

/* 1–2. Hero + Formulário */
export function Hero() {
  return (
    <section
      id={FORM_ID}
      className="dark relative overflow-hidden bg-background pb-24 pt-32 text-foreground lg:pt-40"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="bg-section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent/50 px-4 py-1.5 text-xs font-semibold text-accent-foreground">
              <span className="size-1.5 animate-pulse-ring rounded-full bg-primary" />
              Demonstração personalizada
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              Agende uma <span className="text-gradient-brand">demonstração personalizada</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Conte um pouco sobre sua clínica. Em uma conversa de 30 minutos, mostramos como a
              Nettcom pode ajudar sua equipe a reduzir tarefas manuais, integrar processos e ganhar
              mais controle da operação.
            </p>
          </Reveal>
          <Reveal delay={0.35} className="relative mt-12 hidden lg:block">
            <div className="animate-float">
              <DashboardMock />
            </div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -bottom-8 -right-6 w-56"
            >
              <CallPanelMock className="!p-3 [&_p.text-2xl]:text-lg" />
            </motion.div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:sticky lg:top-28">
          <div className="relative rounded-3xl border border-primary/25 bg-card/80 p-6 shadow-float backdrop-blur sm:p-8">
            <div className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-gradient-brand opacity-20 blur-2xl" />
            <LeadForm />
          </div>
        </Reveal>

        <Reveal className="lg:hidden">
          <DashboardMock />
        </Reveal>
      </div>
    </section>
  );
}

/* 3. Dores */
const dores = [
  { i: MessageSquareText, t: "A recepção passa boa parte do dia respondendo mensagens e confirmando horários." },
  { i: CalendarX, t: "Pacientes faltam porque não visualizaram ou não responderam à confirmação." },
  { i: Layers, t: "Conversas, agenda, prontuários e pagamentos ficam espalhados em diferentes ferramentas." },
  { i: FileSpreadsheet, t: "A equipe precisa repetir informações e atualizar planilhas manualmente." },
  { i: Keyboard, t: "Profissionais perdem tempo digitando evoluções e organizando documentos." },
  { i: Calculator, t: "O fechamento financeiro exige conferências demoradas." },
  { i: FolderSearch, t: "Encontrar o histórico completo de um paciente leva mais tempo do que deveria." },
  { i: TrendingUp, t: "A clínica cresce, mas os processos não acompanham esse crescimento." },
];

export function Dores() {
  return (
    <section className="relative bg-background py-24 text-foreground lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            Crescer não deveria signific aumentar o caos da operação
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Você provavelmente já reconhece alguns destes problemas:
          </p>
        </Reveal>
        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dores.map((d) => (
            <StaggerItem key={d.t}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-soft transition-colors hover:border-destructive/40">
                <div className="mb-5 grid size-11 place-items-center rounded-xl bg-destructive/10 text-destructive transition-transform group-hover:scale-110 group-hover:-rotate-6">
                  <d.i className="size-5" />
                </div>
                <p className="text-[15px] leading-relaxed">{d.t}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mx-auto mt-14 max-w-3xl">
          <p className="rounded-2xl border-l-4 border-primary bg-accent/60 px-6 py-5 text-center text-lg font-semibold text-accent-foreground">
            Quando cada etapa funciona de forma isolada, sua equipe trabalha mais — e ainda tem
            menos controle.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* 4. Agitação */
const agita = [
  { i: MessageCircleWarning, t: "Uma mensagem esquecida pode se transformar em uma consulta perdida." },
  { i: CalendarClock, t: "Uma confirmação que não foi enviada pode deixar um horário vazio." },
  {
    i: Shuffle,
    t: "Uma informação registrada no lugar errado pode gerar retrabalho para a recepção, para o profissional e para o financeiro.",
  },
];

export function Agitacao() {
  return (
    <section className="dark relative overflow-hidden bg-background py-24 text-foreground lg:py-32">
      <div className="bg-section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:items-center">
        <div>
          <Reveal>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl">
              O trabalho manual custa mais do que parece
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-muted-foreground">
              E, quando isso acontece todos os dias, sua equipe fica sobrecarregada, o paciente
              percebe a desorganização e o crescimento da clínica começa a depender de contratar
              mais pessoas para sustentar processos ineficientes.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-xl font-semibold">
              Sua clínica não precisa de mais uma ferramenta isolada.{" "}
              <span className="text-gradient-brand">Precisa de uma operação conectada.</span>
            </p>
          </Reveal>
        </div>
        <div className="space-y-4">
          {agita.map((a, idx) => (
            <motion.div
              key={a.t}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6"
              style={{ marginLeft: `${idx * 24}px` }}
            >
              <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-destructive/15 text-destructive">
                <a.i className="size-5" />
              </div>
              <p className="text-[15px] leading-relaxed">{a.t}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5. Solução */
export function Solucao() {
  return (
    <section className="relative overflow-hidden bg-background py-24 text-foreground lg:py-32">
      <div className="bg-section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            Toda a jornada do paciente conectada em um único sistema
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            A Nettcom Clínicas reúne os principais processos da sua operação em uma plataforma
            integrada.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            <Reveal>
              <p className="text-lg leading-relaxed">
                O paciente entra em contato pelo WhatsApp, encontra um horário, recebe confirmações,
                faz check-in, é chamado para o atendimento e tem seu prontuário atualizado.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Enquanto isso, sua equipe acompanha tudo em uma única visão — sem alternar entre
                conversas, planilhas, agendas e sistemas desconectados.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-xl font-semibold">
                Menos ferramentas. Menos retrabalho.{" "}
                <span className="text-primary">
                  Mais tempo para cuidar do paciente e fazer a clínica crescer.
                </span>
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <ShinyButton href={toForm}>
                Ver a Nettcom em funcionamento <ArrowRight className="size-4" />
              </ShinyButton>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="relative">
            <DashboardMock />
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="absolute -bottom-12 -left-6 hidden w-[70%] md:block"
            >
              <InboxMock className="[&>div:last-child]:min-h-[220px]" />
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 6. Recursos */
const recursos = [
  { i: CalendarDays, t: "Agenda inteligente", d: "Organize horários, turnos, salas, bloqueios e profissionais em uma agenda centralizada. Acompanhe check-ins e tenha mais clareza sobre a rotina do dia." },
  { i: MessageCircle, t: "Atendimento pelo WhatsApp", d: "Receba e organize conversas em uma caixa de entrada integrada ao histórico do paciente. Sua equipe atende com mais contexto e menos troca de telas." },
  { i: Users, t: "CRM de pacientes", d: "Reúna conversas, consultas, pagamentos, preferências e informações importantes em uma única ficha." },
  { i: FileText, t: "Prontuário eletrônico", d: "Registre anamneses, evoluções, anexos e documentos clínicos com acesso rápido, organizado e seguro." },
  { i: Wallet, t: "Financeiro e fechamento", d: "Aplique regras por convênio ou forma de pagamento, acompanhe entradas e facilite o fechamento por profissional e período." },
  { i: FileSignature, t: "Prescrições e documentos", d: "Crie prescrições, certificados e orientações a partir de modelos, com suporte a CID-10 e assinatura digital." },
  { i: Monitor, t: "Painel de chamada para recepção", d: "Chame pacientes por sala em uma tela preparada para TV, com tipografia ampliada, alto contraste e chamada por voz." },
  { i: Package, t: "Estoque e materiais", d: "Registre movimentações, acompanhe o consumo por atendimento e receba alertas sobre materiais." },
];

export function Recursos() {
  return (
    <section className="dark relative overflow-hidden bg-background py-24 text-foreground lg:py-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            Tudo o que sua clínica precisa para funcionar melhor
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <InboxMock />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-5">
            <CallPanelMock />
            <FinanceMock />
          </Reveal>
        </div>

        <Stagger className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {recursos.map((r) => (
            <StaggerItem key={r.t}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
                <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
                <div className="mb-5 grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground transition-transform group-hover:scale-110">
                  <r.i className="size-5" />
                </div>
                <h3 className="text-lg">{r.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* 7. IA */
const ia = [
  { i: Bot, t: "Agendamento automático pelo WhatsApp", d: "A IA identifica a necessidade do paciente, sugere horários disponíveis e confirma o agendamento sem depender da recepção." },
  { i: BellRing, t: "Confirmações inteligentes", d: "Envie confirmações por WhatsApp, e-mail ou push. Em caso de recusa ou falta de resposta, o sistema pode reagendar e realizar novas tentativas automaticamente." },
  { i: Mic, t: "Transcrição do atendimento", d: "Grave a consulta e transforme a conversa em uma anamnese estruturada, reduzindo o tempo gasto digitando." },
  { i: Sparkles, t: "Resumo automático da consulta", d: "Gere um rascunho da evolução, sugestões de CID-10, prescrições e orientações para revisão do profissional." },
  { i: Headset, t: "Copiloto para a recepção", d: "Receba sugestões de resposta baseadas no histórico do paciente, nas políticas e nas informações da clínica." },
  { i: Stethoscope, t: "Triagem assistida", d: "Analise a queixa inicial e identifique a especialidade, o nível de urgência e o direcionamento mais adequado." },
];

export function IA() {
  return (
    <section className="relative overflow-hidden bg-background py-24 text-foreground lg:py-32">
      <div className="bg-section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            Uma clínica que continua trabalhando{" "}
            <span className="text-gradient-brand">enquanto você atende</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            A inteligência artificial da Nettcom participa das etapas que mais consomem tempo da
            equipe — sem exigir ferramentas extras ou comandos complexos.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <Reveal className="lg:sticky lg:top-28">
            <TranscriptionMock />
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {ia.map((x) => (
              <StaggerItem key={x.t}>
                <div className="h-full rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <div className="mb-4 grid size-10 place-items-center rounded-xl bg-gradient-brand text-primary-foreground">
                    <x.i className="size-5" />
                  </div>
                  <h3 className="text-base">{x.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{x.d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal className="mx-auto mt-14 max-w-3xl text-center">
          <p className="text-xl font-semibold">
            A IA cuida das tarefas repetitivas.{" "}
            <span className="text-primary">Sua equipe mantém o controle das decisões.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
