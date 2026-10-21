import { createFileRoute } from "@tanstack/react-router";
import {
  Header,
  Hero,
  Dores,
  Agitacao,
  Solucao,
  Recursos,
  IA,
} from "@/components/lp/sections-top";
import {
  Beneficios,
  ComoFunciona,
  Integracoes,
  Seguranca,
  ParaQuem,
  Objecoes,
  Oferta,
  Planos,
  FAQ,
  CTAFinal,
  Footer,
} from "@/components/lp/sections-bottom";
import { LeadModal } from "@/components/lp/LeadModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nettcom Clínicas — Agende uma demonstração personalizada" },
      {
        name: "description",
        content:
          "Agenda, WhatsApp, prontuário, financeiro e IA conectados em um único sistema para clínicas. Agende uma demonstração de 30 minutos.",
      },
      { property: "og:title", content: "Nettcom Clínicas — Demonstração personalizada" },
      {
        property: "og:description",
        content:
          "Toda a jornada do paciente conectada em um único sistema. Agende uma demonstração de 30 minutos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <Dores />
      <Agitacao />
      <Solucao />
      <Recursos />
      <IA />
      <Beneficios />
      <ComoFunciona />
      <Integracoes />
      <Seguranca />
      <ParaQuem />
      <Objecoes />
      <Oferta />
      <Planos />
      <FAQ />
      <CTAFinal />
      <Footer />
      <LeadModal />
    </main>
  );
}
