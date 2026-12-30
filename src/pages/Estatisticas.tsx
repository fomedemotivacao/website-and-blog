import { Seo } from "@/components/Seo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const sections = [
  {
    title: "Quantas pessoas procrastinam",
    paragraphs: [
      "Estimativas citadas na revisão de Steel, 2007, indicam que 80% a 95% dos estudantes universitários procrastinam, cerca de 75% se consideram procrastinadores e quase 50% procrastinam de forma consistente e problemática. Fonte: Steel, P. 2007, Psychological Bulletin, 133, 65 a 94, doi 10.1037/0033-2909.133.1.65. Limite: são estimativas de estudos antigos com estudantes, não medição nova de adultos no Brasil.",
      "Na mesma revisão, 15% a 20% dos adultos aparecem como procrastinadores crônicos. Limite: faixa de estimativas, não censo.",
    ],
  },
  {
    title: "Intenção não vira ação sozinha",
    paragraphs: [
      "Em 47 testes experimentais com 8.802 pessoas, aumentar muito a intenção, efeito d igual a 0,66, gerou mudança bem menor no comportamento, d igual a 0,36. Fonte: Webb e Sheeran, 2006, Psychological Bulletin, 132, 249 a 268, doi 10.1037/0033-2909.132.2.249. Leitura para você: querer mais forte não resolve. O desenho do dia resolve.",
      "Plano no formato se acontecer X, então você faz Y teve efeito médio a grande sobre atingir a meta, d igual a 0,65, em 94 testes. Fonte: Gollwitzer e Sheeran, 2006, Advances in Experimental Social Psychology, 38, 69 a 119, doi 10.1016/S0065-2601(06)38002-1. Limite: revisão de 2024 corrigindo viés de publicação reduz a estimativa. O efeito existe, o tamanho exato é menor que o número clássico.",
    ],
  },
  {
    title: "Quanto tempo leva um hábito",
    paragraphs: [
      "Em 96 voluntários repetindo um comportamento diário por 84 dias, o tempo mediano para chegar perto do platô de automaticidade foi 66 dias, com variação de 18 a 254 dias entre pessoas. Fonte: Lally e outros, 2010, European Journal of Social Psychology, 40, 998 a 1009, doi 10.1002/ejsp.674. Limite: 66 é mediana de 39 pessoas cuja curva ajustou bem, valores acima de 84 dias são projeção, e 21 dias não é achado de pesquisa.",
      "Na mesma pesquisa, perder uma oportunidade isolada não destruiu a formação do hábito. Leitura para você: falhar um dia é dado, não sentença. O que mata é transformar um dia em abandono.",
    ],
  },
  {
    title: "Acompanhar o progresso funciona",
    paragraphs: [
      "Em 138 estudos randomizados com 19.951 pessoas, intervir para você monitorar o próprio progresso melhorou o alcance da meta com efeito d igual a 0,40. Fonte: Harkin e outros, 2016, Psychological Bulletin, 142, 198 a 229, doi 10.1037/bul0000025. Limite: maioria dos estudos é de saúde, e ajuste por viés de publicação reduz a estimativa.",
      "Registrar fisicamente e mostrar o registro para alguém teve efeito maior que acompanhar só na cabeça e em segredo. Leitura para você: marcar um X por dia no papel não é infantil. É o mecanismo.",
    ],
  },
];

export default function Estatisticas() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Seo
        title="Estatísticas sobre procrastinação, hábitos e disciplina | Fome de Motivação"
        description="Números com fonte sobre procrastinação, tempo para formar hábito, intenção e ação, e acompanhamento de progresso. Atualizada em 30/12/2026."
        path="/estatisticas-procrastinacao-habitos-disciplina/"
      />
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20">
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, hsl(24 95% 53% / 0.14), transparent 70%)" }} />
          <div className="container relative max-w-3xl mx-auto text-center">
            <p className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-5">Dados com fonte · Atualizada em 30/12/2026</p>
            <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] tracking-tight">
              Estatísticas sobre procrastinação, hábitos e disciplina
            </h1>
          </div>
        </section>
        <article className="container max-w-3xl mx-auto pb-24">
          <p className="text-lg md:text-xl text-white/85 leading-relaxed">
            Você não adia porque falta informação. Você adia porque intenção forte muda pouco o comportamento, e os números abaixo mostram onde a alavanca realmente está. Cada dado vem com a fonte original para você conferir e citar.
          </p>
          {sections.map((section) => (
            <section key={section.title} className="mt-14">
              <h2 className="font-display text-2xl md:text-3xl font-black tracking-tight mb-5">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-white/80 leading-relaxed text-base md:text-lg mb-5">{paragraph}</p>
              ))}
            </section>
          ))}
          <section className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
            <h2 className="font-display text-2xl md:text-3xl font-black tracking-tight mb-5">Como citar esta página</h2>
            <p className="text-white/80 leading-relaxed text-base md:text-lg mb-5">
              Fome de Motivação, 2026. Estatísticas sobre procrastinação, hábitos e disciplina.{" "}
              <a className="text-primary hover:underline break-all" href="https://www.fomedemotivacao.com.br/estatisticas-procrastinacao-habitos-disciplina/">
                https://www.fomedemotivacao.com.br/estatisticas-procrastinacao-habitos-disciplina/
              </a>
            </p>
            <p className="text-white/80 leading-relaxed text-base md:text-lg">
              Os números pertencem aos estudos citados. Esta página organiza, traduz e mostra os limites. Nenhum número aqui prova um produto. Eles mostram onde o seu dia trava e qual alavanca tem evidência.
            </p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
