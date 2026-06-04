import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/atlas/Header";
import { Hero } from "@/components/atlas/Hero";
import { Problem } from "@/components/atlas/Problem";
import { WhatAtlasDoes } from "@/components/atlas/WhatAtlasDoes";
import { Privacy } from "@/components/atlas/Privacy";
import { Quality } from "@/components/atlas/Quality";
import { Architecture } from "@/components/atlas/Architecture";
import { HowItWorks } from "@/components/atlas/HowItWorks";
import { UseCases } from "@/components/atlas/UseCases";
import { Delivery } from "@/components/atlas/Delivery";
import { WhyOrgMind } from "@/components/atlas/WhyOrgMind";
import { Difference } from "@/components/atlas/Difference";
import { FinalCTA } from "@/components/atlas/FinalCTA";
import { Footer } from "@/components/atlas/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OrgMind Atlas — приватный ИИ-агент для корпоративных знаний" },
      {
        name: "description",
        content:
          "OrgMind Atlas — приватный ИИ-агент для управления корпоративными знаниями. Превращает документы, политики, регламенты и проектные материалы компании в безопасные ответы с источниками. Локальное, частное облачное или контролируемое облачное развертывание.",
      },
      { property: "og:title", content: "OrgMind Atlas — приватный ИИ-агент для корпоративных знаний" },
      {
        property: "og:description",
        content:
          "Безопасный настраиваемый ИИ-агент для работы с внутренними документами компании: контроль данных, ссылки на источники, гибкая архитектура и встроенный контроль качества.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <Problem />
        <WhatAtlasDoes />
        <Privacy />
        <Quality />
        <Architecture />
        <HowItWorks />
        <UseCases />
        <Delivery />
        <WhyOrgMind />
        <Difference />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
