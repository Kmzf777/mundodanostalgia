import { Header } from "@/components/header";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CreativePricing, type PricingTier } from "@/components/ui/creative-pricing";
import { Sparkles } from "lucide-react";
import { getConfig } from "@/app/admin/actions";

export default async function Home() {
  const config = await getConfig();
  const price = config?.pricing || "R$ 27,00";
  const url = config?.url || "#";

  const pricingTiers: PricingTier[] = [
    {
      name: "ACESSO IMEDIATO AOS CONTEUDOS",
      icon: <Sparkles className="w-6 h-6" />,
      price: price,
      description: "Após a compra você recebe acesso imediato por e-mail",
      features: [],
      color: "amber",
      cta: "COMPRAR AGORA",
      href: url,
      popular: true,
    }
  ];

  return (
    <div className="w-full min-h-screen bg-background text-foreground overflow-x-hidden font-inter relative">
      <Header />
      {/* Container for the Hero Content */}
      <div className="container relative z-10 mx-auto flex flex-col items-center px-4 py-16 md:py-32 md:gap-12 text-center">
        {/* Content Wrapper */}
        <div className="w-full max-w-4xl flex flex-col items-center">
          <h1 className="font-handwritten text-[30px] leading-tight font-bold tracking-tight text-foreground md:text-[64px] lg:text-[80px] text-center">
            Bem-vindo ao Mundo da Nostálgia
          </h1>
          <p className="font-handwritten mt-6 max-w-2xl text-lg font-medium text-muted-foreground md:text-xl leading-relaxed mx-auto">
            Acesso a milhares de episódios clássicos
dos anos 80, 90 e 2000. Tudo organizado e fácil de assistir.</p>
        
        </div>

        {/* Hero Image */}
        <div className="mt-12 w-full flex justify-center">
          <Image
            src="/imagem1.avif"
            alt="Destaque Mundo da Nostalgia"
            width={1200}
            height={675}
            className="w-[90%] md:w-[50%] rounded-lg border-2 border-zinc-900 dark:border-white shadow-[8px_8px_0px_0px] shadow-zinc-900 dark:shadow-white h-auto"
            priority
          />
        </div>

        {/* CTA Button */}
        <div className="mt-8">
          <Button variant="retro" size="lg" className="px-12 py-8 text-xl" asChild>
            <Link href="#pricing">
              QUERO ASSISTIR
            </Link>
          </Button>
        </div>

        {/* Section: Viaje de volta no tempo */}
        <div className="mt-24 w-full flex flex-col items-center text-center gap-8">
          <h2 className="font-handwritten text-3xl md:text-5xl font-bold tracking-tight max-w-4xl">
            Viaje de volta no tempo e reviva a magia dos desenhos e séries clássicas dos anos 80 a 2000.
          </h2>
          <Image
            src="/imagem2.avif"
            alt="Desenhos clássicos"
            width={1200}
            height={675}
            className="w-[90%] md:w-[80%] rounded-lg border-2 border-zinc-900 dark:border-white shadow-[8px_8px_0px_0px] shadow-zinc-900 dark:shadow-white h-auto"
          />
        </div>

        {/* Section: Stats */}
        <div className="mt-24 flex flex-col items-center text-center gap-4">
          <h2 className="font-handwritten text-2xl md:text-4xl font-bold text-primary">
            Encontre Desenhos Exclusivos
          </h2>
          <p className="font-handwritten text-xl md:text-3xl font-semibold">
            São mais de 18.500 episódios
          </p>
          <h3 className="font-handwritten text-2xl md:text-4xl font-bold mt-4">
            Conheça os Detalhes do Mundo da Nostalgia
          </h3>
        </div>

        {/* Section: Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl px-4">
          {/* Card 1 */}
          <div className="bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-white rounded-lg shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white p-8 flex flex-col gap-4 transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px]">
            <h3 className="font-handwritten text-2xl font-bold border-b-2 border-zinc-900 dark:border-white pb-4">COMO FUNCIONA:</h3>
            <ul className="space-y-4 text-lg text-left font-handwritten">
              <li className="flex items-center gap-3">
                <span className="text-2xl">1️⃣</span> Acesse a plataforma
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">2️⃣</span> Escolha seu desenho favorito
              </li>
              <li className="flex items-center gap-3">
                <span className="text-2xl">3️⃣</span> Assista quando quiser
              </li>
            </ul>
            <p className="font-handwritten font-semibold text-xl mt-2">Simples assim.</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-white rounded-lg shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white p-8 flex flex-col gap-4 transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px]">
            <h3 className="font-handwritten text-2xl font-bold border-b-2 border-zinc-900 dark:border-white pb-4">Sempre Com Atualizações</h3>
            <p className="font-handwritten text-lg leading-relaxed">
              Uma incrivel coleção de séries e desenhos animados clássicos dos anos 90 a 2000. Sempre com atualizações.
            </p>
          </div>
        </div>
        {/* Section: TV */}
        <div className="mt-24 mb-16 w-full flex flex-col items-center text-center gap-8">
          <h2 className="font-handwritten text-3xl md:text-5xl font-bold">
            Assista em sua TV
          </h2>
          <Image
            src="/imagem3.avif"
            alt="Assista na TV"
            width={1200}
            height={675}
            className="w-[90%] md:w-[60%] rounded-lg border-2 border-zinc-900 dark:border-white shadow-[8px_8px_0px_0px] shadow-zinc-900 dark:shadow-white h-auto"
          />
          <p className="font-handwritten text-xl md:text-2xl text-muted-foreground max-w-2xl">
            Espelhamento de tela sem complicação, pratico e rápido.
          </p>
        </div>
        {/* Pricing Section */}
        <div id="pricing" className="mt-24 w-full">
            <CreativePricing 
                tag="Oferta Exclusiva"
                title="Comece Sua Jornada"
                description="Acesso completo a todo o catálogo por um preço único."
                tiers={pricingTiers} 
            />
        </div>

        {/* Footer */}
        <footer className="mt-16 mb-8 w-full text-center">
          <p className="font-handwritten text-lg text-muted-foreground">
            Landing Page feita por{" "}
            <a
              href="https://www.instagram.com/vistra.ia/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline hover:text-primary transition-colors"
            >
              Vistra.AI
            </a>
          </p>
        </footer>
    

        
      </div>
    </div>
  );
}
