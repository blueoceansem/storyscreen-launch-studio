import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShinyButton } from "./ShinyButton";

const sizes = [
  "1 profissional",
  "2 a 5 profissionais",
  "6 a 10 profissionais",
  "Mais de 10 profissionais",
];
const fields = [
  { name: "nome", label: "Nome completo", autoComplete: "name", minLength: 2, maxLength: 100 },
  {
    name: "whatsapp",
    label: "WhatsApp profissional",
    autoComplete: "tel",
    type: "tel",
    minLength: 10,
    maxLength: 20,
  },
  {
    name: "cargo",
    label: "Cargo na clínica",
    autoComplete: "organization-title",
    minLength: 2,
    maxLength: 100,
  },
];

export function LeadForm() {
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("nome") ?? "").trim();
    const phone = String(data.get("whatsapp") ?? "").trim();
    const role = String(data.get("cargo") ?? "").trim();
    const size = String(data.get("profissionais") ?? "");
    if (name.length < 2 || role.length < 2 || !sizes.includes(size)) {
      setError("Confira seu nome, cargo e a quantidade de profissionais.");
      return;
    }
    if (!/^[\d\s()+-]+$/.test(phone) || !/^(55)?\d{10,11}$/.test(phone.replace(/\D/g, ""))) {
      setError("Informe um WhatsApp válido com DDD.");
      return;
    }
    setError("");
    const message = [
      "Olá! Gostaria de agendar uma demonstração da Nettcom Clinic.",
      `Nome: ${name}`,
      `WhatsApp profissional: ${phone}`,
      `Cargo na clínica: ${role}`,
      `Quantidade de profissionais: ${size}`,
    ].join("\n");
    const url = new URL("https://wa.me/555125002664");
    url.searchParams.set("text", message);
    window.location.assign(url.toString());
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {fields.map(({ name, label, ...props }) => (
        <div key={name} className="space-y-1.5">
          <Label htmlFor={name}>{label}</Label>
          <Input
            id={name}
            name={name}
            required
            className="h-11 rounded-xl text-base md:text-base"
            {...props}
          />
        </div>
      ))}
      <div className="space-y-1.5">
        <Label htmlFor="profissionais">Quantidade de profissionais</Label>
        <select
          id="profissionais"
          name="profissionais"
          defaultValue=""
          required
          className="h-11 w-full rounded-xl border border-input bg-background px-3 text-base"
        >
          <option value="" disabled>
            Selecione
          </option>
          {sizes.map((size) => (
            <option key={size}>{size}</option>
          ))}
        </select>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <ShinyButton type="submit" className="w-full">
        Agendar minha demonstração <ArrowRight className="size-4 shrink-0" />
      </ShinyButton>
      <p className="text-center text-sm text-muted-foreground">
        Você confirma o envio pelo WhatsApp. Demonstração sem compromisso. Atendimento personalizado
        para sua clínica.
      </p>
    </form>
  );
}
