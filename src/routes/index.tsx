import { createFileRoute } from "@tanstack/react-router";
import { Header, Hero, Dores, Solucao } from "@/components/lp/sections-top";
import {
  Diferenciais,
  Autoridade,
  Planos,
  CTAFinal,
  Footer,
} from "@/components/lp/sections-bottom";
import { NiaChat } from "@/components/lp/NiaChat";

const title = "Nettcom Clinic — Gestão e inteligência artificial para clínicas";
const description =
  "Automatize agendamentos pelo WhatsApp, reduza faltas, agilize prontuários com IA e conecte toda a gestão da sua clínica.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Dores />
        <Solucao />
        <Diferenciais />
        <Autoridade />
        <Planos />
        <CTAFinal />
      </main>
      <Footer />
      <NiaChat />
    </>
  );
}
