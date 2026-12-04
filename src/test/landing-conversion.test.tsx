import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CTAFinal, Planos } from "@/components/lp/sections-bottom";
import { NiaChat } from "@/components/lp/NiaChat";

describe("conversão da LP", () => {
  it("soma os adicionais ao plano e direciona ao formulário", () => {
    render(
      <>
        <Planos />
        <CTAFinal />
      </>,
    );
    fireEvent.change(screen.getByRole("spinbutton", { name: /médico adicional/i }), {
      target: { value: "2" },
    });
    fireEvent.change(screen.getByRole("spinbutton", { name: /administrativo com whatsapp/i }), {
      target: { value: "1" },
    });
    expect(screen.getByRole("status").textContent).toMatch(/1\.042,00/);
    expect(screen.getByRole("link", { name: "Agendar demonstração" })).toHaveAttribute(
      "href",
      "#demonstracao",
    );
    expect(screen.getByLabelText("Cargo na clínica")).toBeRequired();
    expect(screen.getByLabelText("Quantidade de profissionais")).toBeRequired();
  });

  it("abre a NIA sob demanda e direciona para a seção relevante", () => {
    render(<NiaChat />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Conversar com a NIA" }));
    const dialog = screen.getByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: "Consultar planos e valores" }));
    expect(within(dialog).getByRole("link", { name: "Calcular investimento" })).toHaveAttribute(
      "href",
      "#planos",
    );
  });
});
