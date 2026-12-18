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
              <SectionLabel>Manual Do Insight à Ação</SectionLabel>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-balance mb-6">
                Amanhã eu começo. <span className="italic text-accent">Você já disse isso quantas vezes?</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground/75 mb-8 leading-relaxed max-w-xl">
                O mecanismo se chama Dia 1 Pequeno: um exercício pequeno por dia, durante 30 dias, feito para funcionar mesmo sem vontade. Ebook de 105 páginas com o planner de 30 dias incluído. Não é mais motivação. É cumprir uma promessa pequena hoje.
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
            <CTAButton>Quero começar hoje por R$ 19,97</CTAButton>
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
            A promessa era sincera. O problema é que ela foi feita para um você que acorda motivado, e esse você quase nunca aparece. Então o dia passa, a vergonha fica e à noite você promete de novo. Não é falta de caráter. É um passo grande demais, dependente de uma vontade que não vem.
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            {[
              "Esperar motivação falha no primeiro dia sem vontade.",
              "Meta gigante de janeiro quebra na primeira semana.",
              "Vídeo motivacional anima por dez minutos e não muda a manhã seguinte.",
              "Aplicativo de hábito abandonado na primeira semana, porque ele cobra perfeição.",
              "Passo grande demais depende de uma vontade que não vem.",
            ].map((t) => (
              <div key={t} className="flex items-start gap-3 p-5 rounded-xl bg-card border border-border">
                <X className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <p className="text-foreground/85">{t}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-xl md:text-2xl font-serif italic text-accent text-balance">
            Por que o resto não funcionou com você: o tamanho do passo e a dependência de vontade.
          </p>
        </div>
      </section>

      {/* ============ INTENSIFICAÇÃO E GRADUAÇÃO ============ */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <SectionLabel>Os próximos 30 dias vão passar</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-8">
              Com ou sem você, <span className="italic text-accent">o mês passa.</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
              Daqui a 30 dias você vai estar 30 dias mais velho de qualquer jeito. A pergunta não é se o tempo passa. É o que fica marcado quando ele passar: outra promessa quebrada ou uma sequência de dias cumpridos que você pode olhar. Não prometo uma vida nova em 30 dias. Prometo uma estrutura para você parar de negociar consigo um dia de cada vez.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-14 text-left">
            {[
              { t: "Em 7 dias", d: "Você já sabe se consegue cumprir um passo pequeno em dia ruim. É o primeiro teste real, sem depender de empolgação." },
              { t: "Em 15 dias", d: "O planner mostra metade do caminho. Falhar um dia deixa de ser o fim e vira só um dia para retomar." },
              { t: "Em 30 dias", d: "Você junta 30 registros de cumprimento pequeno. Não é perfeição. É prova, escrita por você, de que a sua palavra voltou a valer." },
            ].map(({ t, d }) => (
              <div key={t} className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-serif text-2xl text-accent mb-3">{t}</h3>
                <p className="text-foreground/80 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>

          <div className="p-8 md:p-10 rounded-3xl bg-gradient-cream border border-border">
            <h3 className="font-serif text-3xl md:text-4xl mb-8 text-center">Vamos por degraus, sem pular nenhum.</h3>
            <ol className="space-y-5 max-w-2xl mx-auto">
              {[
                "Você já quebrou promessas que fez para si. Isso é fato, não defeito de caráter.",
                "Na maioria das vezes, o passo era grande demais e dependia de acordar motivado.",
                "Um passo pequeno, feito mesmo sem vontade, treina exatamente o que faltava: cumprir.",
                "Cumprir pequeno por 30 dias reconstrói a confiança na própria palavra.",
                "O Manual organiza esses 30 dias para você não precisar decidir sozinho toda manhã.",
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-4">
                  <span className="font-serif text-2xl text-accent flex-shrink-0">{i + 1}</span>
                  <p className="text-foreground/85 leading-relaxed pt-1">{t}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-center text-muted-foreground">Se um degrau não faz sentido para você, não compre. Se todos fazem, o próximo passo é só o de hoje.</p>
          </div>
        </div>
      </section>

      {/* ============ COMO FUNCIONA ============ */}
      <section className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-terracotta/15 blur-[100px] rounded-full" />
        <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <SectionLabel>Como funciona</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance max-w-3xl mx-auto">
              O mecanismo se chama
              <span className="block text-accent mt-2">Dia 1 Pequeno.</span>
            </h2>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-balance">
              Cada dia tem um único exercício, pequeno o bastante para ser feito em dia ruim. Você não precisa decidir o que fazer, nem esperar a motivação chegar. Abre o Manual, faz o exercício do dia, marca no planner e acabou. Amanhã é outro dia 1. Em 30 dias, você junta 30 provas pequenas de que cumpre o que promete para si.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Brain, t: "Um exercício por dia", d: "Pequeno o bastante para ser feito em dia ruim, mesmo sem vontade." },
              { icon: Compass, t: "Sem decidir o que fazer", d: "Você abre o Manual e faz o exercício do dia, na ordem." },
              { icon: Map, t: "Marca no planner", d: "Registra cada exercício cumprido e enxerga a sequência crescer." },
              { icon: Flame, t: "Amanhã é outro dia 1", d: "Em 30 dias, 30 provas pequenas de que você cumpre o que promete para si." },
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
            <SectionLabel>Eu sei como é</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-balance max-w-3xl mx-auto leading-tight">
              Eu não sou uma <span className="italic text-accent">pessoa disciplinada.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Sparkles, t: "Eu já desisti 100 vezes", d: "O Manual não nasceu de uma frase bonita, nasceu do cansaço de quebrar a própria palavra." },
              { icon: Compass, t: "Sem guru perfeito", d: "Se você procura um guru perfeito, não sou eu." },
              { icon: Target, t: "Um passo pequeno hoje", d: "Se você quer um passo pequeno para cumprir hoje, mesmo sem vontade, é para isso que ele existe." },
              { icon: Zap, t: "Feito para dia ruim", d: "O exercício de hoje foi desenhado para o dia sem vontade." },
              { icon: Repeat, t: "Falhou, retoma", d: "Você retoma no dia seguinte, sem punição e sem recomeçar do zero." },
              { icon: Rocket, t: "Só o exercício de hoje", d: "Você não precisa acreditar em você por 30 dias. Só precisa cumprir o exercício de hoje." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="group p-7 rounded-2xl border border-border hover:border-accent/50 bg-card hover:bg-card/80 transition-all duration-500">
                <Icon className="h-8 w-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-serif text-2xl text-foreground mb-2">{t}</h3>
                <p className="text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <CTAButton>Quero começar hoje por R$ 19,97</CTAButton>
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
              Por dentro do Manual, <span className="italic text-accent">só com o que existe.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              { n: "01", t: "Ebook de 105 páginas", d: "Direto ao ponto, sem teoria solta." },
              { n: "02", t: "Um exercício por dia", d: "Um único exercício por dia, durante 30 dias, feito para funcionar mesmo sem vontade." },
              { n: "03", t: "Planner de 30 dias em PDF", d: "Incluído, para registrar cada exercício cumprido." },
              { n: "04", t: "Na ordem, sem montar plano", d: "Você não precisa montar plano nenhum. Abre, faz o exercício do dia e marca no planner." },
              { n: "05", t: "Pequeno de propósito", d: "O objetivo é cumprir, não impressionar. Pequeno o bastante para dia ruim." },
              { n: "06", t: "Acesso imediato", d: "Acesso liberado após a confirmação do pagamento, pela plataforma de compra." },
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
            Junto vai o planner de 30 dias em PDF, para registrar cada exercício cumprido. É ele que mostra as 30 provas pequenas de que você cumpre o que promete para si.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-left">
            {[
              "Registrar cada exercício cumprido",
              "Marcar o dia feito, sem complicar",
              "Enxergar a sequência dos 30 dias",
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

      {/* ============ PROVA HONESTA ============ */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <SectionLabel>Sem prova inventada</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-8">
            Não vou te mostrar depoimento <span className="italic text-accent">que eu não tenho.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance mb-12">
            Você já viu página demais com estrela, número redondo e gente que ninguém conhece. Aqui a prova é outra: o mecanismo está descrito antes do botão, o preço está no botão, a garantia é de 7 dias e o autor admite que já desistiu 100 vezes. Se não servir para você, peça o reembolso dentro do prazo.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-left mb-12">
            {[
              { t: "Teste o tamanho do passo", d: "Antes de comprar, faça hoje uma coisa pequena que você vem adiando e marque como feita. Se nem isso couber no seu dia, o problema não é falta de curso. É o tamanho do passo." },
              { t: "Confira o que existe", d: "Ebook de 105 páginas, planner de 30 dias em PDF, um exercício por dia, acesso imediato após a confirmação do pagamento. Nada além disso é prometido aqui." },
              { t: "Risco do meu lado", d: "Você tem 7 dias de garantia para abrir, começar e decidir. Quem carrega o risco da promessa sou eu, não você." },
            ].map(({ t, d }) => (
              <div key={t} className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-serif text-2xl mb-3 text-foreground">{t}</h3>
                <p className="text-foreground/80 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <p className="text-xl font-serif italic text-accent text-balance">A pessoa que você quer ser não é a que nunca falha. É a que retoma no dia seguinte.</p>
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
            Você não compra uma promessa. Você abre e faz o Dia 1.
          </h2>
          <div className="grid md:grid-cols-3 gap-10 md:gap-6 lg:gap-8 mt-14">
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
                O sumário: 10 capítulos, do insight ao protocolo do recomeço.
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
                Página 41: quando a vontade não aparece, o plano continua.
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
                Planner Dia 01: prioridades, micro-passo e hábitos da noite.
              </figcaption>
            </figure>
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
                  <span className="text-xs uppercase tracking-widest text-accent font-semibold">Dia 1 Pequeno</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-balance mb-4">
                  Comece pelo dia 1 de hoje.
                </h2>
                <p className="text-foreground/75 text-lg mb-8 max-w-lg">
                  Tudo o que entra, sem valor inventado ao lado de cada item. O preço é um só, e você sabe exatamente o que recebe. Dividido pelos 30 dias, são cerca de R$ 0,67 por dia. O custo de continuar igual não aparece na fatura, mas aparece em mais um ano da mesma promessa.
                </p>

                <ul className="space-y-3 mb-8">
                  {[
                    "Manual Do Insight à Ação: ebook de 105 páginas, direto ao ponto",
                    "Os 30 dias na ordem: um exercício pequeno por dia, sem você montar plano",
                    "Planner de 30 dias em PDF incluído: o registro das suas 30 provas pequenas",
                    "Regra de retomada: falhou um dia, retoma no seguinte, sem recomeçar do zero",
                    "Acesso imediato após a confirmação do pagamento",
                    "Garantia de 7 dias: se não for para você, peça o reembolso dentro do prazo",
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

                <CTAButton>Quero começar hoje por R$ 19,97</CTAButton>

                <p className="mt-5 text-sm text-foreground/60 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> Garantia de 7 dias. Se não for para você, peça o reembolso dentro do prazo.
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
              { q: "E se eu falhar um dia?", a: "Você retoma no dia seguinte, sem punição e sem recomeçar do zero. O Manual foi feito para gente real, não para robô." },
              { q: "Preciso de muito tempo por dia?", a: "Não. O exercício do dia é pequeno de propósito. O objetivo é cumprir, não impressionar." },
              { q: "Já tentei outras coisas e desisti.", a: "Eu também, 100 vezes. Por isso o passo é pequeno e não depende de motivação. Você não precisa acreditar em você por 30 dias. Só precisa cumprir o exercício de hoje." },
              { q: "Não sou uma pessoa disciplinada.", a: "Nem eu. O Manual foi feito exatamente para quem não acorda disciplinado. Se você já fosse, não precisaria dele." },
              { q: "Vou começar na segunda-feira.", a: "A segunda é onde a promessa mora há meses. O dia 1 foi desenhado para caber hoje, no meio da semana, do jeito que o dia está." },
              { q: "É assinatura ou pagamento único?", a: "Pagamento único de R$ 19,97. Cerca de R$ 0,67 por dia durante os 30 dias, sem mensalidade escondida nesta oferta." },
              { q: "Como recebo?", a: "O acesso é liberado após a confirmação do pagamento, pela plataforma de compra." },
              { q: "E se eu não gostar?", a: "Você tem 7 dias de garantia para pedir reembolso dentro do prazo, pela plataforma de compra." },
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
            Os próximos 30 dias vão passar de qualquer jeito. P.S.: você não precisa de motivação para o exercício de hoje. Ele foi desenhado para o dia sem vontade. R$ 19,97, pagamento único, garantia de 7 dias.
          </p>
          <CTAButton>Quero começar hoje por R$ 19,97</CTAButton>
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
