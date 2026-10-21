import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  MessageCircle,
  Camera,
  MessagesSquare,
  FileSignature,
  Wallet,
  MapPin,
  BellRing,
  Code2,
  ShieldCheck,
  ScrollText,
  Lock,
  EyeOff,
  Globe,
  Quote,
  Star,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { ShinyButton } from "./ShinyButton";
import { Logo, toForm } from "./sections-top";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

/* 8. Benefícios */
const beneficios = [
  "Reduzir o tempo gasto com agendamentos e confirmações.",
  "Diminuir faltas e horários ociosos.",
  "Centralizar o histórico completo de cada paciente.",
  "Eliminar planilhas e controles paralelos.",
  "Tornar o atendimento da recepção mais rápido e contextualizado.",
  "Produzir prontuários e documentos com mais agilidade.",
  "Simplificar o fechamento financeiro por profissional.",
  "Melhorar a experiência do paciente antes, durante e depois da consulta.",
  "Crescer sem aumentar proporcionalmente o trabalho administrativo.",
  "Ter mais clareza, segurança e controle sobre toda a operação.",
];

export function Beneficios() {
  return (
    <section className="relative overflow-hidden bg-background py-24 text-foreground lg:py-32">
      <div className="bg-section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">O que muda na rotina da sua clínica</h2>
          <p className="mt-6 text-lg text-muted-foreground">Com a Nettcom, sua clínica pode:</p>
        </Reveal>
        <Stagger className="grid gap-3 sm:grid-cols-2">
          {beneficios.map((b) => (
            <StaggerItem key={b}>
              <div className="flex h-full items-start gap-3 rounded-xl border border-border bg-card p-4">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gradient-brand text-primary-foreground">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <p className="text-[15px] leading-relaxed">{b}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* 9. Como funciona */
const steps = [
  { t: "O paciente entra em contato", d: "A mensagem chega ao atendimento integrado, já vinculada ao histórico do paciente." },
  { t: "O agendamento é realizado", d: "A recepção ou a inteligência artificial encontra a especialidade, o profissional e o melhor horário disponível." },
  { t: "A confirmação é enviada", d: "O paciente recebe lembretes pelo canal mais adequado, com novas tentativas em caso de falta de resposta." },
  { t: "O atendimento acontece", d: "A clínica acompanha o check-in, utiliza o painel de chamada e registra a consulta no prontuário eletrônico." },
  { t: "O financeiro é atualizado", d: "Os valores e as regras da clínica são aplicados para facilitar recebimentos e fechamentos." },
];

export function ComoFunciona() {
  return (
    <section className="dark relative bg-background py-24 text-foreground lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            Um único fluxo, do WhatsApp ao fechamento financeiro
          </h2>
        </Reveal>
        <div className="relative mt-16">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="absolute left-[10%] right-[10%] top-6 hidden h-0.5 origin-left bg-gradient-brand lg:block"
          />
          <Stagger className="grid gap-6 lg:grid-cols-5">
            {steps.map((s, i) => (
              <StaggerItem key={s.t}>
                <div className="relative flex h-full flex-col items-center text-center">
                  <div className="relative z-10 grid size-12 place-items-center rounded-full border-4 border-background bg-gradient-brand text-lg font-semibold text-primary-foreground shadow-soft">
                    {i + 1}
                  </div>
                  <div className="mt-5 flex-1 rounded-2xl border border-border bg-card p-5 shadow-soft">
                    <h3 className="text-base">{s.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <Reveal className="mx-auto mt-14 max-w-3xl text-center">
          <p className="text-lg font-semibold">
            Tudo acontece de forma conectada, sem precisar reconstruir o histórico em cada etapa.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* 10. Integrações */
const integracoes = [
  { i: MessageCircle, t: "WhatsApp" },
  { i: Camera, t: "Instagram" },
  { i: MessagesSquare, t: "Facebook Messenger" },
  { i: FileSignature, t: "D4Sign" },
  { i: Wallet, t: "Asaas" },
  { i: MapPin, t: "ViaCEP" },
  { i: BellRing, t: "Notificações push" },
  { i: Code2, t: "API para integrações personalizadas" },
];

export function Integracoes() {
  return (
    <section className="relative overflow-hidden bg-background py-24 text-foreground lg:py-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:items-center">
        <div>
          <Reveal>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl">
              Conectada às ferramentas que já fazem parte da sua operação
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-muted-foreground">
              A Nettcom integra canais e serviços importantes para a rotina da clínica:
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 rounded-2xl border border-primary/30 bg-accent/40 p-5 text-lg font-semibold">
              Você centraliza a operação sem abrir mão dos canais que seus pacientes já utilizam.
            </p>
          </Reveal>
        </div>
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute left-1/2 top-1/2 -z-0 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/20"
          />
          <Stagger className="relative grid grid-cols-2 gap-3">
            {integracoes.map((x) => (
              <StaggerItem key={x.t}>
                <div className="flex h-full items-center gap-3 rounded-2xl border border-border bg-card/90 p-4 backdrop-blur">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                    <x.i className="size-5" />
                  </div>
                  <span className="text-sm font-semibold">{x.t}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* 11. Segurança */
const seguranca = [
  { i: ShieldCheck, t: "Segurança por clínica", d: "Os dados de cada operação permanecem isolados por meio de políticas de acesso específicas." },
  { i: ScrollText, t: "Auditoria de acessos", d: "Registros ajudam a identificar quando e como as informações foram acessadas." },
  { i: Lock, t: "Proteção dos dados", d: "A plataforma utiliza criptografia em trânsito e mecanismos de consentimento alinhados à LGPD." },
  { i: EyeOff, t: "Privacidade no uso de IA", d: "Os áudios utilizados na transcrição são processados com privacidade e descartados após o processamento." },
  { i: Globe, t: "Operação 100% web", d: "Acesse a plataforma por um navegador moderno, sem depender de instalação local." },
];

export function Seguranca() {
  return (
    <section className="dark relative bg-background py-24 text-foreground lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            Informações clínicas exigem mais do que praticidade
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            A Nettcom foi estruturada para oferecer produtividade sem abrir mão da proteção dos
            dados.
          </p>
        </Reveal>
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {seguranca.map((s) => (
            <StaggerItem key={s.t}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <s.i className="size-6" />
                </div>
                <h3 className="text-base">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* 12. Para quem é */
const paraQuem = [
  "Possuem um ou mais profissionais atendendo.",
  "Utilizam o WhatsApp como canal de relacionamento com pacientes.",
  "Querem reduzir o trabalho manual da recepção.",
  "Precisam integrar agenda, prontuário e financeiro.",
  "Estão crescendo e precisam organizar seus processos.",
  "Desejam utilizar inteligência artificial de forma prática.",
  "Buscam mais controle sobre diferentes salas, profissionais ou unidades.",
];

export function ParaQuem() {
  return (
    <section className="relative overflow-hidden bg-background py-24 text-foreground lg:py-32">
      <div className="bg-section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-5xl px-5">
        <Reveal className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">A Nettcom é ideal para clínicas que:</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-3 sm:grid-cols-2">
          {paraQuem.map((p, i) => (
            <StaggerItem key={p} className={cn(i === paraQuem.length - 1 && "sm:col-span-2")}>
              <div className="flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-sm font-semibold text-accent-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px]">{p}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center">
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Atende operações de{" "}
            <span className="font-semibold text-foreground">
              cardiologia, odontologia, dermatologia, pediatria, fisioterapia, psicologia, estética
            </span>{" "}
            e outras especialidades.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* 13. Objeções */
const objecoes = [
  {
    q: "“Já usamos uma agenda ou sistema de prontuário”",
    a: [
      "O problema normalmente não está na ausência de ferramentas, mas na falta de integração entre elas.",
      "A Nettcom conecta o contato inicial, o agendamento, o atendimento e o financeiro. Assim, sua equipe deixa de transferir informações manualmente entre diferentes sistemas.",
    ],
  },
  {
    q: "“Minha equipe pode ter dificuldade para se adaptar”",
    a: [
      "A plataforma funciona diretamente pelo navegador e foi desenvolvida para acompanhar o fluxo real de clínicas e consultórios. A demonstração apresenta o sistema de acordo com a rotina da sua equipe.",
    ],
  },
  {
    q: "“Tenho receio de migrar os dados dos meus pacientes”",
    a: [
      "A Nettcom permite importar informações por arquivos CSV. Clientes dos planos Pro e Business também contam com apoio durante o processo de onboarding.",
    ],
  },
  {
    q: "“Não quero que a inteligência artificial tome decisões clínicas”",
    a: [
      "A IA atua como apoio operacional e sugere informações para revisão. O profissional continua responsável por validar prontuários, prescrições e decisões relacionadas ao paciente.",
    ],
  },
  {
    q: "“Os dados da clínica estarão seguros?”",
    a: [
      "A plataforma conta com isolamento de dados por clínica, registros de auditoria, criptografia em trânsito e recursos de consentimento alinhados à LGPD.",
    ],
  },
  {
    q: "“Minha clínica ainda é pequena”",
    a: [
      "A Nettcom possui uma opção para consultórios individuais e acompanha a evolução da operação conforme novos profissionais, pacientes e unidades são adicionados.",
    ],
  },
];

export function Objecoes() {
  return (
    <section className="dark relative bg-background py-24 text-foreground lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {objecoes.map((o) => (
            <StaggerItem key={o.q}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
                <Quote className="mb-4 size-7 text-primary" />
                <h3 className="text-lg">{o.q}</h3>
                <div className="mt-3 space-y-3">
                  {o.a.map((p) => (
                    <p key={p} className="text-sm leading-relaxed text-muted-foreground">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* 14. Oferta */
const oferta = [
  "Entender como sua operação funciona atualmente.",
  "Identificar os principais gargalos da recepção e do atendimento.",
  "Mostrar os recursos mais relevantes para sua rotina.",
  "Explicar como funciona a migração dos pacientes.",
  "Recomendar o plano adequado ao tamanho da clínica.",
  "Responder às dúvidas da sua equipe.",
];

export function Oferta() {
  return (
    <section className="relative overflow-hidden bg-background py-24 text-foreground lg:py-32">
      <div className="bg-section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/25 bg-card p-8 shadow-float sm:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl">
                  Conheça a Nettcom aplicada à realidade da sua clínica
                </h2>
                <p className="mt-5 text-lg text-muted-foreground">
                  Agende uma demonstração personalizada de 30 minutos.
                </p>
                <div className="mt-8">
                  <ShinyButton href={toForm}>
                    Agendar minha demonstração <ArrowRight className="size-4" />
                  </ShinyButton>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Sem compromisso. Você só avança se a solução fizer sentido para sua operação.
                  </p>
                </div>
              </div>
              <div>
                <p className="mb-4 font-semibold">Durante a conversa, nossa equipe irá:</p>
                <Stagger className="space-y-2.5">
                  {oferta.map((o) => (
                    <StaggerItem key={o}>
                      <div className="flex items-start gap-3 rounded-xl bg-surface p-3.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={3} />
                        <p className="text-sm">{o}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* 15. Planos */
const planos = [
  {
    n: "Starter",
    p: "R$ 149",
    d: "Para profissionais individuais que estão começando a digitalizar a operação.",
    f: [
      "1 profissional",
      "Até 300 pacientes",
      "Agenda e prontuário",
      "Um canal de WhatsApp integrado",
      "Confirmações por e-mail e push",
      "Suporte por e-mail",
    ],
    cta: "Conhecer o Starter",
    hl: false,
  },
  {
    n: "Pro",
    p: "R$ 299",
    d: "Para clínicas em crescimento com vários profissionais.",
    f: [
      "Até 10 profissionais",
      "Pacientes ilimitados",
      "Todos os módulos",
      "Confirmações por WhatsApp com novas tentativas",
      "Painel de chamada e gestão de salas",
      "Financeiro e fechamento",
      "Assinatura digital",
      "Suporte prioritário",
    ],
    cta: "Agendar demonstração do Pro",
    hl: true,
  },
  {
    n: "Business",
    p: "R$ 799",
    d: "Para redes, franquias e operações com múltiplas unidades.",
    f: [
      "Profissionais ilimitados",
      "Gestão multiunidade",
      "Controle avançado de acessos",
      "Auditoria estendida",
      "SLA e onboarding dedicado",
      "Integrações personalizadas",
    ],
    cta: "Falar sobre o Business",
    hl: false,
  },
];

export function Planos() {
  return (
    <section className="dark relative bg-background py-24 text-foreground lg:py-32">
      <div className="bg-section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">
            Um plano para cada momento da sua clínica
          </h2>
        </Reveal>
        <Stagger className="mt-16 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {planos.map((pl) => (
            <StaggerItem key={pl.n}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-8",
                  pl.hl
                    ? "border-primary/60 bg-accent text-foreground shadow-float ring-1 ring-primary/40 lg:-my-4 lg:py-12"
                    : "border-border bg-card shadow-soft",
                )}
              >
                {pl.hl && (
                  <span className="absolute -top-3 left-1/2 grid size-7 -translate-x-1/2 place-items-center rounded-full bg-gradient-brand text-primary-foreground">
                    <Star className="size-3.5" fill="currentColor" />
                  </span>
                )}
                <h3 className="text-xl">{pl.n}</h3>
                <p className="mt-3 flex items-baseline gap-1">
                  <span className={cn("text-4xl font-semibold", pl.hl && "text-gradient-brand")}>
                    {pl.p}
                  </span>
                  <span className="text-muted-foreground">/mês</span>
                </p>
                <p className="mt-3 text-sm text-muted-foreground">{pl.d}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {pl.f.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={3} />
                      {f}
                    </li>
                  ))}
                </ul>
                <ShinyButton href={toForm} className="mt-8 w-full !px-4 text-sm">
                  {pl.cta}
                </ShinyButton>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* 16. FAQ */
const faq = [
  ["Como funciona a demonstração?", "Realizamos uma conversa de aproximadamente 30 minutos. Um especialista apresenta a plataforma com foco nos processos e desafios da sua clínica."],
  ["Preciso instalar alguma coisa?", "Não. A Nettcom funciona pela web em navegadores modernos e também pode ser utilizada como PWA no celular."],
  ["É possível migrar os pacientes do sistema atual?", "Sim. A plataforma aceita importação por CSV, com apoio de onboarding para clientes dos planos Pro e Business."],
  ["A Nettcom substitui minha agenda e meu prontuário atuais?", "A plataforma reúne agenda, prontuário, comunicação, financeiro e outros módulos. Durante a demonstração, avaliamos quais processos poderão ser centralizados."],
  ["A inteligência artificial registra tudo automaticamente?", "A IA prepara transcrições, resumos e sugestões. As informações clínicas permanecem sujeitas à revisão e aprovação do profissional."],
  ["Posso utilizar em mais de uma unidade?", "Sim. O plano Business foi desenvolvido para operações com múltiplas clínicas ou unidades."],
];

export function FAQ() {
  return (
    <section className="relative bg-background py-24 text-foreground lg:py-32">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">Perguntas frequentes</h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <Accordion type="single" collapsible className="space-y-3">
            {faq.map(([q, a], i) => (
              <AccordionItem
                key={q}
                value={`f${i}`}
                className="rounded-2xl border border-border bg-card px-6 data-[state=open]:border-primary/40"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

/* 17. CTA final */
export function CTAFinal() {
  return (
    <section className="dark relative overflow-hidden bg-background py-24 text-foreground lg:py-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="bg-section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl">
            Sua clínica pode crescer{" "}
            <span className="text-gradient-brand">sem multiplicar o trabalho manual</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            Se a recepção está sobrecarregada, as informações estão espalhadas e os processos
            dependem de controles paralelos, o problema não vai desaparecer com o aumento da
            demanda.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-4 max-w-3xl text-lg">
            Veja como conectar toda a jornada do paciente e transformar tarefas repetitivas em uma
            operação mais simples, produtiva e organizada.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ShinyButton href={toForm}>
              Agendar demonstração <ArrowRight className="size-4" />
            </ShinyButton>
            <ShinyButton href={toForm} className="shiny-cta-light">
              Falar com um especialista
            </ShinyButton>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Demonstração personalizada de 30 minutos. Sem compromisso e com foco nos desafios reais
            da sua clínica.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="dark border-t border-border bg-background py-10 text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <Logo />
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Nettcom Clínicas</p>
      </div>
    </footer>
  );
}
