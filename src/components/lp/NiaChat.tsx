import { useState } from "react";
import { Bot, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const topics = [
  {
    label: "Conhecer o WhatsApp Inteligente",
    answer:
      "A NIA atende pelo WhatsApp 24h, agenda consultas no sistema e ajuda com lembretes, confirmações e reagendamentos.",
    href: "#como-funciona",
    action: "Ver como funciona",
  },
  {
    label: "Conhecer o prontuário com IA",
    answer: "A IA organiza o áudio da consulta em um registro para o médico revisar e validar.",
    href: "#como-funciona",
    action: "Ver o fluxo",
  },
  {
    label: "Consultar planos e valores",
    answer:
      "O plano completo custa R$ 795,00 por mês e inclui 5 usuários. Use a calculadora para simular usuários adicionais.",
    href: "#planos",
    action: "Calcular investimento",
  },
  {
    label: "Saber como funciona a migração",
    answer:
      "A migração é gratuita, com implantação acompanhada por especialistas e suporte humano.",
    href: "#migracao",
    action: "Ver detalhes da implantação",
  },
  {
    label: "Falar com um especialista",
    answer: "Conte um pouco sobre sua clínica para solicitar uma demonstração personalizada.",
    href: "#demonstracao",
    action: "Ir para o formulário",
  },
];

export function NiaChat() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof topics)[number]>();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Conversar com a NIA"
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-foreground px-4 py-3 text-sm font-semibold text-background shadow-float focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:bottom-6 sm:right-6"
        >
          <Bot aria-hidden className="size-5" /> NIA
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-card p-5 text-card-foreground sm:p-6">
        <DialogTitle className="flex items-center gap-2 text-xl">
          <Bot aria-hidden className="size-6 text-primary" /> NIA
        </DialogTitle>
        <DialogDescription className="text-base">
          Olá! Quer descobrir como a Nettcom Clinic pode simplificar a rotina da sua clínica?
        </DialogDescription>
        <div>
          <p className="mb-2 font-semibold">Como posso ajudar?</p>
          <div className="grid gap-2">
            {topics.map((topic) => (
              <button
                key={topic.label}
                type="button"
                aria-pressed={selected === topic}
                onClick={() => setSelected(topic)}
                className="rounded-xl border border-border px-3 py-2 text-left text-sm font-medium hover:bg-accent aria-pressed:border-primary aria-pressed:bg-accent"
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite">
          {selected && (
            <div className="rounded-xl bg-accent p-4 text-sm">
              <p>{selected.answer}</p>
              <a
                href={selected.href}
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex items-center gap-2 font-semibold underline underline-offset-4"
              >
                {selected.action}
                <ArrowRight aria-hidden className="size-4" />
              </a>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
