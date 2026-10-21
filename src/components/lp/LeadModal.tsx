import { useEffect, useSyncExternalStore } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { LeadForm } from "./LeadForm";

/* Store mínimo para abrir o pop-up do formulário a partir de qualquer CTA. */
let open = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function openLeadForm() {
  open = true;
  emit();
}

function setOpen(v: boolean) {
  open = v;
  emit();
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function LeadModal({ autoOpenDelay = 800 }: { autoOpenDelay?: number }) {
  const isOpen = useSyncExternalStore(
    subscribe,
    () => open,
    () => false,
  );

  useEffect(() => {
    const t = window.setTimeout(openLeadForm, autoOpenDelay);
    return () => window.clearTimeout(t);
  }, [autoOpenDelay]);

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent className="max-h-[92vh] max-w-lg overflow-y-auto rounded-2xl border-border bg-card p-6 text-card-foreground shadow-float sm:p-8">
        <div className="pr-6">
          <DialogTitle className="text-2xl leading-tight">
            Agende uma <span className="text-gradient-brand">demonstração personalizada</span>
          </DialogTitle>
          <DialogDescription className="mt-3 text-sm text-muted-foreground">
            Conte um pouco sobre sua clínica. Em uma conversa de 30 minutos, mostramos como a
            Nettcom pode ajudar sua equipe a reduzir tarefas manuais, integrar processos e ganhar
            mais controle da operação.
          </DialogDescription>
        </div>
        <LeadForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
