import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, X, Brain, Compass, Target, Zap, Repeat, Sparkles, BookOpen, Map, Rocket, Lock, Clock, ShieldCheck, Flame, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import cover from "@/assets/manual-cover.webp";
import coverSmall from "@/assets/manual-cover-small.webp";


const CHECKOUT_URL = "https://pay.kiwify.com.br/9h8nNa3";
const META_PIXEL_IDS = ["717652076654203", "29088969417471964"];
const PRODUCT_VALUE = 19.97;
const PRODUCT_NAME = "Manual Do Insight à Ação";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    __metaPixelHomeLoaded?: boolean;
  }
}

const buildCheckoutUrl = () => {
  if (typeof window === "undefined") return CHECKOUT_URL;
  try {
    const current = new URLSearchParams(window.location.search);
    const checkout = new URL(CHECKOUT_URL);
    current.forEach((value, key) => {
      if (key.toLowerCase().startsWith("utm_")) checkout.searchParams.set(key, value);
    });
    return checkout.toString();
  } catch {
    return CHECKOUT_URL;
  }
};

const ensureMetaPixel = () => {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__metaPixelHomeLoaded) return;
  window.__metaPixelHomeLoaded = true;

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      const self = fbq as unknown as {
        callMethod?: (...a: unknown[]) => void;
        queue: unknown[];
      };
      if (self.callMethod) self.callMethod(...args);
      else self.queue.push(args);
    } as unknown as Window["fbq"] & { queue: unknown[]; loaded: boolean; version: string; push: unknown };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.push = fbq;
    window.fbq = fbq;
    window._fbq = fbq;
  }

  if (!document.getElementById("meta-pixel-script")) {
    const script = document.createElement("script");
    script.id = "meta-pixel-script";
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  META_PIXEL_IDS.forEach((id) => window.fbq?.("init", id));
  window.fbq?.("track", "PageView");
  window.fbq?.("track", "ViewContent", {
    content_name: PRODUCT_NAME,
    content_type: "product",
    value: PRODUCT_VALUE,
    currency: "BRL",
  });
};

const trackInitiateCheckout = () => {
  ensureMetaPixel();
  window.fbq?.("track", "InitiateCheckout", {
    content_name: PRODUCT_NAME,
    content_type: "product",
    value: PRODUCT_VALUE,
    currency: "BRL",
  });
};

const CTAButton = ({ children = "Quero começar hoje", className = "", size = "lg" as "lg" | "default" }) => (
  <a href={buildCheckoutUrl()} onClick={trackInitiateCheckout} target="_blank" rel="noopener noreferrer" className="inline-block">
    <Button
      size={size}
      className={`bg-gradient-cta hover:opacity-95 text-primary-foreground font-bold tracking-wide shadow-cta hover:shadow-elegant transition-all duration-300 hover:-translate-y-0.5 rounded-full px-8 py-7 text-base md:text-lg ${className}`}
    >
      {children}
      <ArrowRight className="ml-2 h-5 w-5" />
    </Button>
  </a>
);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-3 mb-6">
    <span className="h-px w-8 bg-gold" />
    <span className="text-xs md:text-sm uppercase tracking-[0.25em] text-accent font-semibold">{children}</span>
    <span className="h-px w-8 bg-gold" />
  </div>
);

const Index = () => {
  const pixelStarted = useRef(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  useEffect(() => {
    if (pixelStarted.current) return;
    pixelStarted.current = true;
    const start = () => ensureMetaPixel();
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 8000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 1200);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader />
      <main>
      {/* ============ HERO ============ */}
      <section className="relative bg-gradient-hero text-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-terracotta/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24 md:pt-40 md:pb-32">

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-up">
              <SectionLabel>Manual Do Insight à Ação</SectionLabel>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-balance mb-6">
                Amanhã eu começo. <span className="italic text-accent">Você já disse isso quantas vezes?</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground/75 mb-8 leading-relaxed max-w-xl">
                30 dias. 1 exercício por dia. Mesmo sem vontade. Ebook de 105 páginas com o planner de 30 dias incluído, sem teoria solta e sem esperar a motivação chegar.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-6">
                <CTAButton>Quero começar hoje por R$ 19,97</CTAButton>
                <a href="#video" className="inline-flex items-center gap-2 text-foreground/80 hover:text-accent transition-colors font-medium">
                  <Play className="h-4 w-4" /> Ver o vídeo <ChevronDown className="h-4 w-4 animate-bounce" />
                </a>
              </div>
              <p className="text-sm text-foreground/60 mb-10">Pagamento único. Acesso imediato. Garantia de 7 dias.</p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-foreground/60">
                <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-accent" /> Acesso imediato</div>
                <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-accent" /> Pagamento seguro via Kiwify</div>
                <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> Garantia de 7 dias</div>
              </div>

            </div>

            <div className="relative animate-fade-in lg:justify-self-end">
              <div className="absolute -inset-16 bg-gradient-to-tr from-gold/30 via-accent/20 to-transparent blur-3xl rounded-full" />
              <img
                src={cover}
                alt="Capa do Manual Do Insight à Ação"
                className="relative w-full max-w-md mx-auto drop-shadow-[0_40px_60px_rgba(0,0,0,0.85)] rotate-[-2deg] hover:rotate-0 transition-transform duration-700"
                width={720}
                height={804}
                fetchPriority="high"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ VÍDEO DE VENDAS ============ */}
      <section id="video" className="py-24 md:py-32 bg-background">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <SectionLabel>Antes de decidir</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-6">
            Veja o que é o Manual, <span className="italic text-accent">sem enrolação.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-12">
            Eu já desisti 100 vezes. O Manual nasceu disso, não de uma frase bonita.
          </p>
          <div className="relative w-full overflow-hidden rounded-3xl border border-border shadow-elegant bg-card" style={{ aspectRatio: "16 / 9" }}>
            {videoLoaded ? (
              <iframe
                src="https://www.youtube-nocookie.com/embed/kiPx8xJNDO0?rel=0&autoplay=1"
                title="Vídeo de vendas do Manual Do Insight à Ação"
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setVideoLoaded(true)} aria-label="Assistir ao vídeo de vendas" className="absolute inset-0 h-full w-full group">
                <img src="https://i.ytimg.com/vi/kiPx8xJNDO0/hqdefault.jpg" alt="" width={480} height={360} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-background transition-transform group-hover:scale-105"><Play className="h-9 w-9 fill-current" /></span>
                </span>
              </button>
            )}
          </div>
          <div className="mt-12">
            <CTAButton>Quero começar hoje</CTAButton>
          </div>
        </div>
      </section>

      {/* ============ CENA REAL ============ */}
      <section id="dor" className="py-24 md:py-32 bg-gradient-cream">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <SectionLabel>Eu sei como é</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-8">
            Você promete de noite.
            <span className="block text-accent italic">Acorda e pega o celular.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance mb-12">
            Você promete que amanhã vai ser diferente. Acorda, rola o feed e, quando vê, o dia passou. Não é falta de vontade. É falta de um primeiro passo pequeno o bastante para dar hoje.
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            {[
              "Você vive cheio de ideias e não mantém nada por mais de alguns dias.",
              "Você já começou animado e desistiu na primeira semana.",
              "Você acorda sem vontade e espera a motivação chegar para começar.",
              "Você sabe o que precisa fazer, mas não faz.",
            ].map((t) => (
              <div key={t} className="flex items-start gap-3 p-5 rounded-xl bg-card border border-border">
                <X className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <p className="text-foreground/85">{t}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-xl md:text-2xl font-serif italic text-accent text-balance">
            Você não precisa de motivação. Precisa de um dia 1.
          </p>
        </div>
      </section>

      {/* ============ COMO FUNCIONA ============ */}
      <section className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-terracotta/15 blur-[100px] rounded-full" />
        <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <SectionLabel>Como funciona</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance max-w-3xl mx-auto">
              30 dias. 1 exercício por dia.
              <span className="block text-accent mt-2">Mesmo sem vontade.</span>
            </h2>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-balance">
              Dia 1: faz uma coisa só, bem feita. Cada dia tem uma ação pequena e concreta, que cabe na sua rotina mesmo nos dias sem ânimo. Nada de teoria para ler e esquecer.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Brain, t: "Disciplina, não motivação", d: "A diferença entre motivação e disciplina, para sair do efeito sanfona." },
              { icon: Compass, t: "Hábitos com direção", d: "Como alinhar seus hábitos ao que realmente importa para você." },
              { icon: Map, t: "Rotina que sustenta", d: "Como montar uma rotina simples, que dá para manter na vida real." },
              { icon: Flame, t: "Continuar sem ânimo", d: "Como seguir quando bate desânimo, preguiça ou frustração." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="bg-card rounded-2xl p-7 shadow-soft border border-border hover:shadow-elegant transition-all duration-500 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center mb-5">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-2xl mb-2 text-foreground">{t}</h3>
                <p className="text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ O QUE MUDA EM 30 DIAS ============ */}
      <section id="beneficios" className="py-24 md:py-32 bg-gradient-cream">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <SectionLabel>O que muda em 30 dias</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-balance max-w-3xl mx-auto leading-tight">
              Não é virar outra pessoa. É <span className="italic text-accent">parar de recomeçar do zero.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Sparkles, t: "Clareza de hoje", d: "Clareza do que fazer hoje, não de tudo de uma vez." },
              { icon: Compass, t: "Rotina nos dias ruins", d: "Uma rotina que continua mesmo quando o dia não ajuda." },
              { icon: Target, t: "Uma coisa bem feita", d: "Você troca a lista gigante por um exercício que cabe no dia." },
              { icon: Zap, t: "Queda vira aprendizado", d: "A queda vira aprendizado, não motivo para parar." },
              { icon: Repeat, t: "Sequência viva", d: "30 dias depois, uma sequência viva, não mais uma promessa." },
              { icon: Rocket, t: "Foco que volta rápido", d: "Como transformar uma queda em retomada, sem esperar segunda-feira." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="group p-7 rounded-2xl border border-border hover:border-accent/50 bg-card hover:bg-card/80 transition-all duration-500">
                <Icon className="h-8 w-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-serif text-2xl text-foreground mb-2">{t}</h3>
                <p className="text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <CTAButton>Começar meus 30 dias</CTAButton>
          </div>
        </div>
      </section>

      {/* ============ POR DENTRO ============ */}
      <section className="py-24 md:py-32 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(45deg, white 25%, transparent 25%, transparent 75%, white 75%)", backgroundSize: "40px 40px" }} />
        <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <SectionLabel>Por dentro do Manual</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-balance max-w-3xl mx-auto leading-tight">
              O que você recebe, <span className="italic text-accent">sem letra miúda.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              { n: "01", t: "Ebook de 105 páginas", d: "O Manual Do Insight à Ação completo, em formato digital para ler no celular, tablet ou computador." },
              { n: "02", t: "30 exercícios, 1 por dia", d: "Uma ação pequena e concreta por dia, feita para caber na rotina e para os dias sem vontade." },
              { n: "03", t: "Planner de 30 dias incluído", d: "Planner em PDF com páginas diárias de intenção e reflexão, checklist de hábitos e revisão semanal." },
              { n: "04", t: "Reflexão final dos 30 dias", d: "Um fechamento para enxergar o que mudou e decidir o próximo ciclo com clareza." },
              { n: "05", t: "Metas, hábitos e propósito", d: "Como organizar metas, hábitos e propósito em um plano claro, sem excesso de teoria." },
              { n: "06", t: "Retomada depois da queda", d: "Como transformar uma queda em aprendizado e retomar o foco rápido, sem jogar tudo fora." },
            ].map(({ n, t, d }) => (
              <div key={n} className="flex gap-5 p-6 rounded-2xl bg-card/40 border border-border backdrop-blur hover:bg-card/60 transition-colors">
                <span className="font-serif text-3xl text-accent flex-shrink-0">{n}</span>
                <div>
                  <h3 className="font-serif text-2xl mb-2 text-foreground">{t}</h3>
                  <p className="text-foreground/70 leading-relaxed">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PLANNER ============ */}
      <section id="depoimentos" className="py-24 md:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <SectionLabel>O planner</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-balance max-w-3xl mx-auto leading-tight mb-8">
            A empolgação passa. <span className="italic text-accent">A sequência precisa ficar.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance mb-12">
            Junto vai o planner em PDF. Páginas diárias para intenção e reflexão, checklist de hábitos, revisão semanal do progresso e uma reflexão final dos 30 dias. É ele que segura a sequência quando a empolgação passa.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-left">
            {[
              "Intenção e reflexão de cada dia",
              "Checklist de hábitos para marcar o feito",
              "Revisão semanal do progresso",
            ].map((t) => (
              <div key={t} className="flex items-start gap-3 p-5 rounded-xl bg-card border border-border">
                <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <p className="text-foreground/85">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ANTES E DEPOIS ============ */}
      <section className="py-24 md:py-32 bg-gradient-cream">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <SectionLabel>Antes e depois</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-balance max-w-3xl mx-auto leading-tight">
              A diferença entre <span className="italic text-muted-foreground">prometer</span> toda noite e <span className="italic text-accent">cumprir</span> um dia de cada vez.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 md:p-10 rounded-3xl bg-card border border-border">
              <h3 className="font-serif text-3xl mb-6 text-muted-foreground">Antes</h3>
              <ul className="space-y-4">
                {[
                  "Promessa feita de noite, esquecida de manhã",
                  "Celular na mão antes de sair da cama",
                  "Começo animado, desistência na primeira semana",
                  "Esperando a motivação chegar para agir",
                  "Mil ideias na cabeça, nenhuma fora do papel",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-foreground/70">
                    <X className="h-5 w-5 mt-0.5 flex-shrink-0 text-secondary" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 md:p-10 rounded-3xl bg-gradient-cta text-primary-foreground shadow-elegant">
              <h3 className="font-serif text-3xl mb-6">Depois</h3>
              <ul className="space-y-4">
                {[
                  "Um exercício claro para o dia de hoje",
                  "Planner marcando o que foi feito",
                  "Rotina simples, mesmo nos dias ruins",
                  "Queda tratada como aprendizado, não como fim",
                  "30 dias de sequência para olhar e continuar",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <Check className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ OFERTA ============ */}
      <section id="oferta" className="py-24 md:py-32 bg-background">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-10">
            <SectionLabel>Sua oferta de hoje</SectionLabel>
          </div>
          <div className="rounded-[2rem] bg-gradient-hero p-8 md:p-16 shadow-elegant relative overflow-hidden border border-border">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-terracotta/30 blur-3xl rounded-full" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/15 blur-3xl rounded-full" />
            <div className="relative grid md:grid-cols-[1fr_auto] gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 border border-accent/30 mb-5">
                  <Flame className="h-4 w-4 text-accent" />
                  <span className="text-xs uppercase tracking-widest text-accent font-semibold">Oferta por tempo limitado</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-4">
                  Manual Do Insight à Ação
                </h2>
                <p className="text-foreground/75 text-lg mb-8 max-w-lg">
                  Ebook de 105 páginas, 30 dias, 1 exercício por dia, com o planner de 30 dias incluído.
                </p>

                <ul className="space-y-3 mb-8">
                  {[
                    "Acesso imediato após a compra",
                    "Planner de 30 dias em PDF incluído",
                    "Pagamento único, sem assinatura",
                    "Garantia de 7 dias",
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-3 text-foreground/90">
                      <Check className="h-5 w-5 text-accent flex-shrink-0" /> {t}
                    </li>
                  ))}
                </ul>

                <div className="flex items-baseline gap-3 mb-8">
                  <span className="font-serif text-6xl md:text-7xl text-accent leading-none">R$ 19,97</span>
                  <span className="text-foreground/60">pagamento único</span>
                </div>

                <CTAButton>Quero começar hoje</CTAButton>

                <p className="mt-5 text-sm text-foreground/60 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> Pagamento processado com segurança via Kiwify. Garantia de 7 dias: se não for para você, peça o reembolso dentro do prazo.
                </p>
              </div>

              <div className="hidden md:block">
                <img src={coverSmall} alt="Manual Do Insight à Ação" width={512} height={572} loading="lazy" className="w-64 drop-shadow-[0_30px_40px_rgba(0,0,0,0.75)] rotate-3" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="py-24 md:py-32 bg-gradient-cream">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <SectionLabel>Perguntas frequentes</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl text-balance leading-tight">
              Tire suas dúvidas antes de começar.
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {[
              { q: "O que eu recebo?", a: "O ebook Manual Do Insight à Ação, com 105 páginas e 30 exercícios, 1 por dia, mais o planner de 30 dias em PDF incluído." },
              { q: "Como eu recebo?", a: "Por e-mail, logo depois da confirmação do pagamento. É digital, você lê no celular, no tablet ou no computador." },
              { q: "É um livro físico?", a: "Não. É digital, você lê no celular, no tablet ou no computador." },
              { q: "Preciso estar motivado para começar?", a: "Não. O método foi feito para os dias sem vontade. O exercício do dia 1 é pequeno de propósito: faz uma coisa só, bem feita." },
              { q: "Vou conseguir aplicar com rotina corrida?", a: "A proposta é 1 exercício pequeno por dia, não um sistema que exige horas livres que você não tem." },
              { q: "E se não funcionar para mim?", a: "Você tem 7 dias de garantia. Se não for para você, peça o reembolso dentro do prazo." },
            ].map(({ q, a }, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-card border border-border rounded-xl px-6 shadow-soft">
                <AccordionTrigger className="font-serif text-lg md:text-xl text-foreground hover:no-underline text-left py-5">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5 text-base">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="py-24 md:py-36 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(circle at center, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-terracotta/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <BookOpen className="h-12 w-12 text-accent mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-balance mb-8">
            Amanhã de novo, ou <span className="italic text-accent">dia 1 hoje?</span>
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed text-balance mb-10 max-w-2xl mx-auto">
            30 dias. 1 exercício por dia. Mesmo sem vontade. O primeiro passo é pequeno de propósito, para você dar hoje.
          </p>
          <CTAButton>Quero começar hoje</CTAButton>
          <p className="mt-6 text-sm text-foreground/60">R$ 19,97 • Pagamento único • Garantia de 7 dias</p>
        </div>
      </section>

      {/* ============ PRIVACIDADE ============ */}
      <section id="privacidade" className="py-10 bg-background border-t border-border">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-2xl mb-3">Privacidade</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Esta página usa o pixel da Meta para medir anúncios e entender quais campanhas levam pessoas ao Manual. Os dados de compra são tratados pela Kiwify no checkout.
          </p>
        </div>
      </section>

      </main>

      <div className="fixed bottom-0 inset-x-0 z-40 bg-background/90 backdrop-blur border-t border-border px-4 py-3 md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="leading-tight">
            <span className="font-serif text-xl text-accent">R$ 19,97</span>
            <span className="block text-xs text-foreground/60">Pagamento único</span>
          </div>
          <CTAButton size="default">Quero começar hoje</CTAButton>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
};

export default Index;
