import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, X, Brain, Compass, Target, Zap, Repeat, Sparkles, BookOpen, Map, Rocket, Lock, Clock, ShieldCheck, Flame, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import cover from "@/assets/manual-cover.webp";
import coverSmall from "@/assets/manual-cover-small.webp";
import previaSumario from "@/assets/previa-sumario.webp";
import previaPagina41 from "@/assets/previa-pagina-41.webp";
import previaPlannerDia1 from "@/assets/previa-planner-dia1.webp";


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
              <p className="font-serif italic text-accent text-xl md:text-2xl mb-4">A cena acaba. O dia seguinte fica.</p><SectionLabel>Para quem sente tudo e mesmo assim trava</SectionLabel>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-balance mb-6">
                Você chorou na cena. Prometeu mudar. <span className="italic text-accent">E hoje travou de novo.</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground/75 mb-8 leading-relaxed max-w-xl">
                O problema nunca foi sentir pouco. Você sente. O que falta é um passo pequeno para o dia comum, quando não tem cena, não tem música e ninguém está olhando. É isso que eu construí: um caminho de 30 dias para parar de travar depois de sentir tudo, um dia pequeno de cada vez.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-6">
                <CTAButton>Quero sair do travamento por R$ 19,97</CTAButton>
                <a href="#video" className="inline-flex items-center gap-2 text-foreground/80 hover:text-accent transition-colors font-medium">
                  <Play className="h-4 w-4" /> Ver o vídeo <ChevronDown className="h-4 w-4 animate-bounce" />
                </a>
              </div>
              <p className="text-sm text-foreground/60 mb-10">R$ 19,97, pagamento único, acesso imediato, 7 dias de garantia. O ebook de 105 páginas e o Planner de 30 Dias vão juntos, como veículo. A solução é o dia feito.</p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-foreground/60">
                <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-accent" /> Acesso imediato</div>
                <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-accent" /> Pagamento seguro via Kiwify</div>
                <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> Garantia de 7 dias</div>
              </div>

            </div>

            <div className="relative animate-fade-in lg:justify-self-end">
              <div className="absolute -inset-16 bg-gradient-to-tr from-gold/30 via-accent/20 to-transparent blur-3xl rounded-full" />
              <img
                src={cover} srcSet={`${coverSmall} 512w, ${cover} 720w`} sizes="(max-width: 1023px) calc(100vw - 3rem), 448px" decoding="async"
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
          <SectionLabel>Confissão do autor</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-6">
            Eu já desisti cem vezes. <span className="italic text-accent">Não é força de expressão.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-12">
            Eu sou o Lisomar, o Fome de Motivação. Antes de falar de disciplina para qualquer pessoa, eu negociei comigo mesmo em todas as manhãs que consigo lembrar. Comecei e parei. Prometi e quebrei a promessa no mesmo dia. O que mudou não foi um vídeo que me emocionou mais forte. Foi trocar a promessa grande por um dia pequeno, feito mesmo sem vontade, e registrar esse dia para não depender da memória nem do humor. Foi esse caminho que eu escrevi. Não para quem já é disciplinado. Para quem sente tudo e trava igual a mim.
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
            <CTAButton>Quero começar o Dia 1 por R$ 19,97</CTAButton>
          </div>
        </div>
      </section>

      {/* ============ CENA REAL ============ */}
      <section id="dor" className="py-24 md:py-32 bg-gradient-cream">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <SectionLabel>Você conhece esse roteiro</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-8">
            A emoção passa.
            <span className="block text-accent italic">O dia seguinte fica.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance mb-12">
            Você conhece esse roteiro. À noite, uma cena te atravessa. Um pai falando com o filho. Uma mãe se despedindo. Um homem que não desistiu. Você salva o vídeo, promete que amanhã vai ser diferente e dorme com o peito cheio. Amanhã chega sem trilha sonora. Chega com conta, cansaço e a mesma negociação de sempre: depois eu começo. A emoção fez a parte dela. Quem não tinha um passo era você. Não é falta de caráter. É falta de um dia pequeno o bastante para cumprir quando a vontade não aparece.
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            {[
              "À noite, uma cena te atravessa.",
              "Você salva o vídeo e promete que amanhã vai ser diferente.",
              "Amanhã chega sem trilha sonora.",
              "Chega com conta, cansaço e a mesma negociação de sempre.",
              "Não é falta de caráter.",
            ].map((t) => (
              <div key={t} className="flex items-start gap-3 p-5 rounded-xl bg-card border border-border">
                <X className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <p className="text-foreground/85">{t}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-xl md:text-2xl font-serif italic text-accent text-balance">
            É falta de um dia pequeno o bastante para cumprir quando a vontade não aparece.
          </p>
        </div>
      </section>

      {/* ============ INTENSIFICAÇÃO E GRADUAÇÃO ============ */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <SectionLabel>A solução e o mecanismo</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-8">
              A solução tem nome: <span className="italic text-accent">Dia 1 Pequeno.</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
              Você não precisa virar outra pessoa em 30 dias. Precisa de 30 dias em que a negociação perdeu. Um exercício por dia, pequeno o bastante para fazer hoje, sério o bastante para mudar o rumo. Fez, marca no Planner. Falhou um dia, retoma no seguinte sem recomeçar do zero e sem se punir.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-14 text-left">
            {[
              { t: "Hoje", d: "Um passo pequeno e concreto, mesmo sem vontade." },
              { t: "Amanhã", d: "Outro. A sequência começa a pesar a seu favor." },
              { t: "Em 30 dias", d: "Você tem 30 marcas de dias feitos, ou sabe exatamente onde trava. Nos dois casos, saiu do lugar onde a emoção sozinha te deixava." },
            ].map(({ t, d }) => (
              <div key={t} className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-serif text-2xl text-accent mb-3">{t}</h3>
                <p className="text-foreground/80 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>

          <div className="p-8 md:p-10 rounded-3xl bg-gradient-cream border border-border">
            <h3 className="font-serif text-3xl md:text-4xl mb-8 text-center">A sequência começa a pesar a seu favor.</h3>
            <ol className="space-y-5 max-w-2xl mx-auto">
              {[
                "Você não precisa virar outra pessoa em 30 dias.",
                "Um exercício por dia, pequeno o bastante para fazer hoje.",
                "Sério o bastante para mudar o rumo.",
                "Fez, marca no Planner.",
                "Falhou um dia, retoma no seguinte sem recomeçar do zero e sem se punir.",
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-4">
                  <span className="font-serif text-2xl text-accent flex-shrink-0">{i + 1}</span>
                  <p className="text-foreground/85 leading-relaxed pt-1">{t}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-center text-muted-foreground">Precisa de 30 dias em que a negociação perdeu.</p>
          </div>
        </div>
      </section>

      {/* ============ COMO FUNCIONA ============ */}
      <section className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-terracotta/15 blur-[100px] rounded-full" />
        <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <SectionLabel>Dia 1 Pequeno</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance max-w-3xl mx-auto">
              Um dia pequeno de cada vez.
              <span className="block text-accent mt-2">Dia 1 Pequeno.</span>
            </h2>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-balance">
              Nos dois casos, saiu do lugar onde a emoção sozinha te deixava. Você não precisa virar outra pessoa em 30 dias. Precisa de um passo pequeno para o dia comum, quando não tem cena, não tem música e ninguém está olhando.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Brain, t: "Um exercício por dia", d: "Pequeno o bastante para fazer hoje, sério o bastante para mudar o rumo." },
              { icon: Compass, t: "Fez, marca no Planner", d: "O Planner registra o dia feito. Não a intenção, o feito." },
              { icon: Map, t: "Falhou, retoma", d: "Retoma no dia seguinte sem recomeçar do zero e sem se punir." },
              { icon: Flame, t: "Amanhã é outro dia 1", d: "Em 30 dias, você tem 30 marcas de dias feitos, ou sabe exatamente onde trava." },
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
            <SectionLabel>Você conhece esse roteiro</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-balance max-w-3xl mx-auto leading-tight">
              Para quem sente tudo <span className="italic text-accent">e trava igual a mim.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Sparkles, t: "Eu já desisti cem vezes", d: "Eu negociei comigo mesmo em todas as manhãs que consigo lembrar." },
              { icon: Compass, t: "Não é força de expressão", d: "Comecei e parei. Prometi e quebrei a promessa no mesmo dia." },
              { icon: Target, t: "O que mudou", d: "Foi trocar a promessa grande por um dia pequeno, feito mesmo sem vontade." },
              { icon: Zap, t: "Registrar o dia", d: "Para não depender da memória nem do humor." },
              { icon: Repeat, t: "Sem se punir", d: "Falhou um dia, retoma no seguinte sem recomeçar do zero." },
              { icon: Rocket, t: "Foi esse caminho que eu escrevi", d: "Não para quem já é disciplinado. Para quem sente tudo e trava igual a mim." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="group p-7 rounded-2xl border border-border hover:border-accent/50 bg-card hover:bg-card/80 transition-all duration-500">
                <Icon className="h-8 w-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-serif text-2xl text-foreground mb-2">{t}</h3>
                <p className="text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <CTAButton>Quero começar o Dia 1 por R$ 19,97</CTAButton>
          </div>
        </div>
      </section>

      {/* ============ POR DENTRO ============ */}
      <section className="py-24 md:py-32 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(45deg, white 25%, transparent 25%, transparent 75%, white 75%)", backgroundSize: "40px 40px" }} />
        <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <SectionLabel>O veículo por dentro</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-balance max-w-3xl mx-auto leading-tight">
              O veículo é um ebook. <span className="italic text-accent">A solução é parar de travar.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              { n: "01", t: "Manual Do Insight à Ação", d: "Nada de teoria solta. Tem 105 páginas e 10 capítulos, da faísca da mudança ao protocolo do recomeço." },
              { n: "02", t: "Um dia, um exercício", d: "Pequeno o bastante para fazer hoje." },
              { n: "03", t: "Planner de 30 dias em PDF", d: "O Planner registra o dia feito. Não a intenção, o feito." },
              { n: "04", t: "O caminho inteiro, sem mistério", d: "Você sabe onde está e qual é o próximo passo." },
              { n: "05", t: "Feito para o dia comum", d: "Inclusive no dia em que a vontade não aparece." },
              { n: "06", t: "Acesso imediato", d: "Pagamento na Kiwify e acesso imediato ao ebook e ao Planner em PDF." },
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
          <SectionLabel>O Planner registra o feito</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-balance max-w-3xl mx-auto leading-tight mb-8">
            Não a intenção. <span className="italic text-accent">O feito.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance mb-12">
            Se você já desistiu de si mesmo mais vezes do que consegue contar, o problema nunca foi falta de vontade. Foi falta de um dia pequeno o bastante para cumprir. O Planner 30 Dias de Ação vai junto para marcar cada dia feito e enxergar a sequência.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-left">
            {[
              "Marcar cada dia feito",
              "Registrar o dia feito, não a intenção",
              "Enxergar a sequência",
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
            <SectionLabel>A emoção e o dia feito</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-balance max-w-3xl mx-auto leading-tight">
              A diferença entre <span className="italic text-muted-foreground">chorar na cena</span> e <span className="italic text-accent">fechar um dia feito</span>.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 md:p-10 rounded-3xl bg-card border border-border">
              <h3 className="font-serif text-3xl mb-6 text-muted-foreground">Hoje, travado</h3>
              <ul className="space-y-4">
                {[
                  "Você chorou na cena e prometeu mudar",
                  "Amanhã chega sem trilha sonora",
                  "Chega com conta, cansaço e a mesma negociação de sempre",
                  "Depois eu começo",
                  "A emoção fez a parte dela. Quem não tinha um passo era você",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-foreground/70">
                    <X className="h-5 w-5 mt-0.5 flex-shrink-0 text-secondary" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 md:p-10 rounded-3xl bg-gradient-cta text-primary-foreground shadow-elegant">
              <h3 className="font-serif text-3xl mb-6">Com o Dia 1 Pequeno</h3>
              <ul className="space-y-4">
                {[
                  "Hoje, um passo pequeno e concreto, mesmo sem vontade",
                  "Fez, marca no Planner",
                  "Amanhã, outro. A sequência começa a pesar a seu favor",
                  "Falhou um dia, retoma no seguinte sem se punir",
                  "Em 30 dias, 30 marcas de dias feitos, ou você sabe exatamente onde trava",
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

      {/* ============ PROVA HONESTA ============ */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <SectionLabel>Prova honesta</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-8">
            Não vou te mostrar depoimento <span className="italic text-accent">que eu não tenho.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance mb-12">
            Eu poderia encher esta página de frases bonitas com nome inventado. Não vou. O que eu tenho para te mostrar é o produto por dentro, o caminho dos 30 dias e a garantia de 7 dias para você abrir, fazer o Dia 1 e decidir com o material na mão.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-left mb-12">
            {[
              { t: "O produto por dentro", d: "Você vê as páginas reais antes de decidir." },
              { t: "O caminho dos 30 dias", d: "Um exercício por dia e um planner para registrar o dia feito." },
              { t: "Garantia de 7 dias", d: "Para você abrir, fazer o Dia 1 e decidir com o material na mão." },
            ].map(({ t, d }) => (
              <div key={t} className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-serif text-2xl mb-3 text-foreground">{t}</h3>
                <p className="text-foreground/80 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <p className="text-xl font-serif italic text-accent text-balance">Não vou encher esta página de frases bonitas com nome inventado.</p>
        </div>
      </section>

      {/* ============ PROVA CIENTÍFICA ============ */}
      <section className="py-24 md:py-32 bg-gradient-cream">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-12">
            Você não precisa de mais intenção. <span className="italic text-accent">Precisa de um dia feito.</span>
          </h2>
          <div className="text-left max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Em 47 experimentos, aumentar a intenção das pessoas produziu uma mudança bem menor no comportamento. Querer mudar não é o mesmo que mudar. Por isso o Manual não tenta te deixar mais motivado. Ele coloca um exercício pequeno na sua frente, hoje.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Registrar também importa. Uma meta-análise de 138 estudos, com 19.951 pessoas, achou que acompanhar o próprio progresso aumentou o alcance da meta. É para isso que o Planner de 30 Dias vai junto: você marca o exercício cumprido e enxerga a sequência, em vez de confiar na memória.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
              E eu não vou te prometer hábito formado em 30 dias. Num estudo com 96 voluntários repetindo um comportamento todos os dias no mesmo contexto, a mediana estimada para a ação ficar quase automática foi de 66 dias, com variação de 18 a 254 dias. Perder uma oportunidade não desfez o processo. Os 30 dias do Manual são o começo: um exercício por dia, registro no planner e retomada no dia seguinte quando falhar.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Fontes: Webb e Sheeran, 2006. Harkin e outros, 2016. Lally e outros, 2010.
            </p>
          </div>
        </div>
      </section>

      {/* ============ PRÉVIA POR DENTRO ============ */}
      <section className="pt-24 md:pt-32 bg-background">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-center max-w-3xl mx-auto">
            Olha como ele é por dentro, nas páginas reais.
          </h2>
          <p className="mt-6 text-center font-serif italic text-accent text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto">Não acredite em mim. Olhe o Dia 1 e decida se cabe no seu dia comum.</p><div className="grid md:grid-cols-3 gap-10 md:gap-6 lg:gap-8 mt-14">
            <figure className="max-w-sm mx-auto w-full md:max-w-none">
              <img
                src={previaSumario}
                alt="Sumário do Manual Do Insight à Ação"
                width={534}
                height={804}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-2xl border border-border/60 shadow-sm"
              />
              <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
                O caminho inteiro, sem mistério. Você sabe onde está e qual é o próximo passo.
              </figcaption>
            </figure>
            <figure className="max-w-sm mx-auto w-full md:max-w-none">
              <img
                src={previaPagina41}
                alt="Página 41 do Manual: Quando a vontade não aparece"
                width={534}
                height={804}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-2xl border border-border/60 shadow-sm"
              />
              <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
                Um dia, um exercício. Pequeno o bastante para fazer hoje.
              </figcaption>
            </figure>
            <figure className="max-w-sm mx-auto w-full md:max-w-none">
              <img
                src={previaPlannerDia1}
                alt="Página Dia 01 do Planner 30 Dias"
                width={534}
                height={804}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-2xl border border-border/60 shadow-sm"
              />
              <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
                O Planner registra o dia feito. Não a intenção, o feito.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ============ OFERTA ============ */}
      <section id="oferta" className="py-24 md:py-32 bg-background">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-10">
            <SectionLabel>Para sair do travamento</SectionLabel>
          </div>
          <div className="rounded-[2rem] bg-gradient-hero p-8 md:p-16 shadow-elegant relative overflow-hidden border border-border">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-terracotta/30 blur-3xl rounded-full" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/15 blur-3xl rounded-full" />
            <div className="relative grid md:grid-cols-[1fr_auto] gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 border border-accent/30 mb-5">
                  <Flame className="h-4 w-4 text-accent" />
                  <span className="text-xs uppercase tracking-widest text-accent font-semibold">Dia 1 Pequeno</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-4">
                  O que você recebe para sair do travamento
                </h2>
                <p className="text-foreground/75 text-lg mb-8 max-w-lg">
                  A solução é parar de travar depois de sentir tudo. O ebook e o Planner são o veículo. Preço único de R$ 19,97, com garantia de 7 dias.
                </p>

                <ul className="space-y-3 mb-8">
                  {[
                    "Manual Do Insight à Ação, ebook de 105 páginas, 30 dias, 1 exercício por dia",
                    "Planner 30 Dias de Ação, para marcar cada dia feito e enxergar a sequência",
                    "Acesso imediato depois do pagamento na Kiwify",
                    "Garantia de 7 dias: abriu, fez o Dia 1 e não era para você, pede o reembolso",
                    "A solução é o dia feito. O ebook e o Planner vão juntos, como veículo",
                    "Garantia de 7 dias para abrir, fazer o Dia 1 e decidir com o material na mão",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-foreground/90">
                      <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" /> {t}
                    </li>
                  ))}
                </ul>

                <div className="flex items-baseline gap-3 mb-8">
                  <span className="font-serif text-6xl md:text-7xl text-accent leading-none">R$ 19,97</span>
                  <span className="text-foreground/60">pagamento único</span>
                </div>

                <CTAButton>Quero começar o Dia 1 por R$ 19,97</CTAButton>

                <p className="mt-5 text-sm text-foreground/60 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> Garantia de 7 dias. Abriu, fez o Dia 1 e não era para você, pede o reembolso.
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
              Perguntas de quem trava.
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {[
              { q: "Isso é só mais um ebook de motivação?", a: "Não. Motivação é o que a cena já te deu de graça. Aqui não tem frase para te emocionar. Tem um exercício pequeno por dia e um planner para registrar o dia feito." },
              { q: "E se eu falhar no meio dos 30 dias?", a: "Você retoma no dia seguinte. O protocolo do recomeço existe porque falhar faz parte. O que encerra o caminho é abandonar, não falhar um dia." },
              { q: "Preciso de quanto tempo por dia?", a: "O exercício do dia foi feito para caber num dia comum, inclusive no dia em que a vontade não aparece. Se coubesse só no dia perfeito, não serviria para quem trava." },
              { q: "Como recebo?", a: "Pagamento na Kiwify e acesso imediato ao ebook e ao Planner em PDF." },
              { q: "E se eu não gostar?", a: "Você tem 7 dias de garantia. Abre, faz o Dia 1 e decide com o material na mão." },
              { q: "Preciso virar outra pessoa em 30 dias?", a: "Não. Precisa de 30 dias em que a negociação perdeu. Um exercício por dia, pequeno o bastante para fazer hoje." },
              { q: "E se eu já desisti de mim muitas vezes?", a: "Se você já desistiu de si mesmo mais vezes do que consegue contar, o problema nunca foi falta de vontade. Foi falta de um dia pequeno o bastante para cumprir." },
              { q: "Isso serve para o dia sem vontade?", a: "O exercício do dia foi feito para caber num dia comum, inclusive no dia em que a vontade não aparece." },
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
            A próxima cena vai te emocionar de novo. <span className="italic text-accent">E depois?</span>
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed text-balance mb-10 max-w-2xl mx-auto">
            Você pode continuar colecionando emoção e travando no dia seguinte. Ou pode fazer hoje o primeiro dia pequeno, sem vontade mesmo, e marcar no Planner. Daqui a 30 dias, ou você tem 30 marcas, ou tem mais 30 desculpas. A escolha continua sendo sua. Agora ela tem um caminho. P.S.: Se você chegou até aqui, não foi por falta de emoção. Foi porque a emoção sozinha não resolveu. Começa pelo Dia 1 Pequeno e deixa a sequência falar por você. Garantia de 7 dias, acesso imediato.
          </p>
          <CTAButton>Quero começar o Dia 1 por R$ 19,97</CTAButton>
          <p className="mt-6 text-sm text-foreground/60">R$ 19,97 • Pagamento único • Garantia de 7 dias</p><p className="mt-10 font-serif italic text-accent text-xl md:text-2xl">A cena acaba. O dia seguinte fica.</p>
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
          <CTAButton size="default">Quero começar o Dia 1</CTAButton>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
};

export default Index;
