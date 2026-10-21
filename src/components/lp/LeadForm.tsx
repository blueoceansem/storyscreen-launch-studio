import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ShinyButton } from "./ShinyButton";
import { ArrowRight } from "lucide-react";

const options = [
  "Trabalho sozinho",
  "2 a 5 profissionais",
  "6 a 10 profissionais",
  "Mais de 10 profissionais",
  "Temos múltiplas unidades",
];

const schema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(100),
  whatsapp: z
    .string()
    .trim()
    .regex(/^[\d\s()+-]{10,20}$/, "Informe um WhatsApp válido"),
  email: z.string().trim().email("Informe um e-mail válido").max(255),
  clinica: z.string().trim().min(2, "Informe o nome da clínica").max(120),
  profissionais: z.string().min(1, "Selecione uma opção"),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function LeadForm({ onSuccess }: { onSuccess?: () => void } = {}) {
  const [values, setValues] = useState({
    nome: "",
    whatsapp: "",
    email: "",
    clinica: "",
    profissionais: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  const set = (k: keyof typeof values, v: string) => setValues((s) => ({ ...s, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(values);
    if (!r.success) {
      const errs: Errors = {};
      r.error.issues.forEach((i) => (errs[i.path[0] as keyof Errors] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    toast.success("Recebemos seus dados!", {
      description: "Sem compromisso. Nossa equipe entrará em contato para agendar o melhor horário.",
    });
    setValues({ nome: "", whatsapp: "", email: "", clinica: "", profissionais: "" });
    onSuccess?.();
  };

  const field = (
    id: keyof typeof values,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs font-semibold">
        {label}
      </Label>
      <Input
        id={id}
        value={values[id]}
        onChange={(e) => set(id, id === "whatsapp" ? maskPhone(e.target.value) : e.target.value)}
        className="h-11 rounded-xl bg-background/60"
        aria-invalid={!!errors[id]}
        {...props}
      />
      {errors[id] && <p className="text-xs text-destructive">{errors[id]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      {field("nome", "Nome", { autoComplete: "name" })}
      <div className="grid gap-4 sm:grid-cols-2">
        {field("whatsapp", "WhatsApp", { inputMode: "tel", autoComplete: "tel" })}
        {field("email", "E-mail", { type: "email", autoComplete: "email" })}
      </div>
      {field("clinica", "Nome da clínica", { autoComplete: "organization" })}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold">Quantos profissionais atuam na clínica?</Label>
        <Select value={values.profissionais} onValueChange={(v) => set("profissionais", v)}>
          <SelectTrigger className="h-11 rounded-xl bg-background/60" aria-invalid={!!errors.profissionais}>
            <SelectValue placeholder="Selecione" />
          </SelectTrigger>
          <SelectContent>
            {options.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.profissionais && (
          <p className="text-xs text-destructive">{errors.profissionais}</p>
        )}
      </div>
      <ShinyButton type="submit" className="w-full">
        Quero conhecer a Nettcom <ArrowRight className="size-4" />
      </ShinyButton>
      <p className="text-center text-xs text-muted-foreground">
        Sem compromisso. Nossa equipe entrará em contato para agendar o melhor horário.
      </p>
    </form>
  );
}
