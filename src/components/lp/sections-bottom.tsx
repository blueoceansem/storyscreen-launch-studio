import { useState } from "react";
import {
  ArrowRight,
  Check,
  Globe,
  Lock,
  Monitor,
  PhoneCall,
  MessagesSquare,
  Sparkles,
  FileSignature,
  ChartNoAxesCombined,
} from "lucide-react";
import { Logo, toForm } from "./sections-top";
import { ShinyButton } from "./ShinyButton";
import { LeadForm } from "./LeadForm";

const diferencias = [
  [PhoneCall, "Telefonia inteligente", "PABX, URA e atendimento por voz com IA."],
  [MessagesSquare, "Omnichannel", "WhatsApp, Instagram e Facebook centralizados."],
  [Sparkles, "Inteligência artificial", "Automação integrada à rotina da clínica."],
  [FileSignature, "Documentos digitais", "Receitas, atestados e assinatura digital."],
  [Monitor, "Painel de chamada", "Organização dos atendimentos por sala."],
  [Lock, "Proteção de dados", "Criptografia, backups e controle de acesso."],
  [ChartNoAxesCombined, "Gestão e indicadores", "Acompanhe resultados e repasses médicos."],
  [Globe, "Acesso 100% web", "Acesse a clínica de diferentes dispositivos."],
] as const;

export function Diferenciais() {
  return (
    <section className="dark bg-background py-12 text-foreground sm:py-16">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="max-w-4xl text-3xl sm:text-4xl">
          Sua clínica não precisa de mais sistemas. Precisa que tudo funcione junto.
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Comunicação, atendimento, inteligência artificial e gestão clínica conectados em uma única
          operação.
        </p>
        <dl className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {diferencias.map(([Icon, title, text]) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-5">
              <Icon aria-hidden className="mb-3 size-5 text-primary" />
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1 text-base text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-lg font-semibold">
          Menos ferramentas. Menos retrabalho. Mais controle.
        </p>
      </div>
    </section>
  );
}

const migracao = [
  "Migração gratuita do sistema atual.",
  "Implantação acompanhada por especialistas.",
  "Suporte humano e consultivo.",
  "Sem fidelidade.",
];
const inclusos = [
  "WhatsApp Inteligente com IA.",
  "Agendamento e confirmação automáticos.",
  "Prontuário eletrônico com IA.",
  "Telefonia e atendimento integrado.",
  "Gestão financeira e relatórios.",
];

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Autoridade() {
  return (
    <section id="migracao" className="bg-background py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-7 px-5 lg:grid-cols-[1.25fr_1fr] lg:items-start">
        <div>
          <h2 className="text-3xl sm:text-4xl">
            Uma nova rotina para sua clínica. Com quem entende de atendimento.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Há mais de 18 anos, a Nettcom desenvolve soluções de tecnologia, comunicação e
            atendimento.
          </p>
          <p className="mt-2 text-lg text-muted-foreground">
            Essa experiência deu origem à Nettcom Clinic.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["+18 anos", "de experiência em tecnologia."],
              ["24 horas", "de atendimento inteligente."],
              ["100% web", "sem necessidade de instalação."],
              ["1 plataforma", "para conectar sua operação."],
            ].map(([value, detail]) => (
              <div key={value} className="rounded-2xl bg-accent p-4">
                <dt className="text-xl font-semibold">{value}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
          <h3 className="mb-5 text-xl">Mudar de sistema não precisa ser complicado.</h3>
          <Checklist items={migracao} />
        </div>
      </div>
    </section>
  );
}

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function Planos() {
  const [medicos, setMedicos] = useState(0);
  const [administrativos, setAdministrativos] = useState(0);
  const total = 795 + medicos * 99 + administrativos * 49;

  return (
    <section id="planos" className="dark bg-background py-12 text-foreground sm:py-16">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="max-w-4xl text-3xl sm:text-4xl">
          Uma operação completa por um único investimento.
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Atendimento inteligente, comunicação e gestão clínica em uma plataforma que acompanha o
          crescimento da sua equipe.
        </p>
        <div className="mt-7 grid gap-6 rounded-3xl border border-border bg-card p-5 sm:p-8 lg:grid-cols-2">
          <div>
            <h3 className="text-lg">NETTCOM CLINIC COMPLETO</h3>
            <p className="mt-3 text-3xl font-semibold sm:text-4xl">
              R$ 795,00<span className="text-lg font-medium">/mês</span>
            </p>
            <p className="mb-5 mt-2 text-muted-foreground">5 usuários com acesso total inclusos.</p>
            <Checklist items={inclusos} />
          </div>
          <fieldset className="rounded-2xl bg-accent/50 p-5">
            <legend className="sr-only">Calculadora de investimento</legend>
            <h3 className="text-xl">Precisa adicionar mais profissionais?</h3>
            <div className="mt-4 grid gap-4">
              {[
                { title: "Médico adicional", price: 99, count: medicos, update: setMedicos },
                {
                  title: "Administrativo com WhatsApp",
                  price: 49,
                  count: administrativos,
                  update: setAdministrativos,
                },
              ].map(({ title, price, count, update }) => (
                <label key={title} className="grid grid-cols-[1fr_5rem] items-center gap-3">
                  <span>
                    {title}
                    <small className="block text-sm text-muted-foreground">
                      {currency.format(price)}/mês
                    </small>
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={count}
                    onChange={(e) => update(Math.max(0, Math.trunc(e.target.valueAsNumber || 0)))}
                    className="min-w-0 rounded-xl border border-border bg-background px-2 py-2 text-center"
                  />
                </label>
              ))}
            </div>
            <output aria-live="polite" className="mt-5 block text-xl font-semibold">
              {currency.format(total)}/mês
            </output>
          </fieldset>
          <div className="lg:col-span-2">
            <ShinyButton href={toForm}>
              Agendar demonstração <ArrowRight className="size-4" />
            </ShinyButton>
            <p className="mt-4 text-sm text-muted-foreground">
              Migração gratuita • Implantação assistida • Sem fidelidade
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CTAFinal() {
  return (
    <section id="demonstracao" className="bg-background py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-7 px-5 lg:grid-cols-2 lg:items-start">
        <div>
          <h2 className="text-3xl sm:text-4xl">
            Quanto custa mais um mês operando da mesma maneira?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Automatize seu atendimento, aproveite melhor sua agenda e conecte toda a gestão da sua
            clínica com a Nettcom Clinic.
          </p>
          <p className="mt-4 text-lg">
            Conheça a plataforma em uma demonstração personalizada para sua operação.
          </p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-5 shadow-float sm:p-8">
          <h3 className="mb-5 text-2xl">Fale com um especialista Nettcom</h3>
          <LeadForm />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="dark border-t border-border bg-background py-7 text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 sm:flex-row">
        <Logo />
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Nettcom Clinic</p>
      </div>
    </footer>
  );
}
