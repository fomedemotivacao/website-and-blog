// Trava anti-gemeo do blog, ordem do dono em 02/01/2027.
// Regra da dor: tema e titulo nascem da frase que a pessoa digita no Google
// quando esta sofrendo o problema. Titulo claro com a dor e promessa honesta
// de resposta, sem clickbait falso e sem titulo poetico que ninguem busca.
// Titulo que vence no Google (estudo 02/01/2027): dor/busca nas primeiras
// palavras, 50 a 60 caracteres como alvo (aceita 40 a 65, barra acima de 70),
// 6 a 11 palavras, segunda metade com resposta especifica e positiva.
// Numero, pergunta e ano so quando verdadeiros e entregues no artigo.
// Sem colchetes, sem palavra de poder vazia, sem repetir a busca.
// A comparacao e contra TODOS os artigos vivos e seus clusters/pilares,
// nao so os ultimos 14. Tema em cluster com pilar ou titulo parecido com
// artigo vivo nao publica: escolhe tema livre ou aborta o dia sem gemeo.

export function slugify(text) {
  return String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim()
    .replace(/\s+/g, '-').replace(/-+/g, '-').slice(0, 70);
}
const STOP = new Set(['a','o','e','de','da','do','das','dos','em','no','na','nos','nas','para','por','com','sem','que','se','ao','aos','um','uma','voce','quando','como','mais','muito','sobre','seu','sua','te','lhe']);
export function titleWords(t) {
  return new Set(slugify(t).split('-').filter(w => w.length > 2 && !STOP.has(w)));
}
export function tooSimilar(a, b) {
  const A = titleWords(a), B = titleWords(b);
  if (!A.size || !B.size) return false;
  const inter = [...A].filter(w => B.has(w)).length;
  return inter / Math.min(A.size, B.size) >= 0.6;
}

// Clusters que ja tem pilar vivo. Se o tema cai aqui, e gemeo.
export const CLUSTERS_COM_PILAR = {
  'paralisia-escolha': ['paralisia da escolha','opcoes demais','nao decidir','tomada de decisao','decidir melhor'],
  'adiar-procrastinacao': ['procrastinacao','adiamos','adiar o que importa','deixar para depois','deixamos para depois'],
  'motivacao-disciplina': ['motivacao some','disciplina sustenta','manter a motivacao','sem vontade'],
  'habitos': ['mudar habitos','criar habitos','habitos consistentes'],
  'medo-fracasso': ['medo de fracassar','medo do fracasso','fracasso paralisa'],
  'comparacao': ['comparar com os outros','comparacao nas redes','espelho das redes'],
  'vinculos': ['vinculos que','relacionamentos e crescimento','pessoas que escolhemos'],
  'limites': ['dizer nao','limites pessoais','impor limites'],
  'foco': ['melhorar o foco','foco e concentracao','distracao'],
  'autoconfianca': ['desenvolver autoconfianca','autoconfianca nao nasce'],
  'proposito': ['proposito de vida','encontrar proposito'],
  'gratidao': ['praticar gratidao','gratidao forcada'],
  'resiliencia-persistencia': ['desenvolver resiliencia','desenvolver persistencia','persistir faz sentido'],
  'zona-conforto': ['zona de conforto'],
  'perdao': ['perdoar e se libertar','o perdao'],
  'mudanca-plano': ['adaptar a mudancas','mudar de plano'],
  'ansiedade-mente': ['lidar com a ansiedade','cuidar da saude mental','clareza mental'],
  'energia-tempo': ['gerenciar o tempo','energia nao horas','descanso para produtividade'],
  'autossabotagem': ['parar de se autossabotar','autossabotagem'],
  'perfeccionismo': ['lidar com o perfeccionismo','excelencia perfeccionismo'],
  'comunicacao': ['melhorar a comunicacao','falamos tanto e ouvimos pouco'],
  'solidao-presenca': ['solidao saudavel','viver mais presente','ausencia de presenca'],
  'criatividade-identidade': ['desenvolver criatividade','construir identidade','dificil mudar quem'],
  'sonhos-metas': ['transformar sonhos em metas','sonhos e metas'],
  'autocuidado-vulnerabilidade': ['praticar autocuidado','mostrar vulnerabilidade'],
  'paciencia-responsabilidade': ['desenvolver paciencia','responsabilidade pessoal'],
  'autoconhecimento-crenca': ['desenvolver autoconhecimento','acreditar que pode melhorar','mentalidade de crescimento'],
  'coragem-lideranca': ['ser mais corajoso','lideranca pessoal','coragem real'],
};

// Temas livres pela dor buscada, ampliados em 02/01/2027 por ordem do dono
// (aumente a quantidade de temas e foque na dor): 155 temas, meses de
// fila a 1 artigo/dia. Cada um passou na trava contra os 61 vivos, os 28
// clusters com pilar, os demais da fila e validateTitle. Titulo sugerido:
// dor buscada nas primeiras palavras + promessa honesta.
export const TEMAS_LIVRES_DOR = [
  { tema: 'vergonha de pedir ajuda', dor: 'tenho vergonha de pedir ajuda e tento resolver tudo sozinho', angulo: 'por que pedir ajuda parece fraqueza e como pedir sem se diminuir', sensacao: 'pedir ajuda e uma habilidade, nao uma derrota', keyword: 'tenho vergonha de pedir ajuda o que fazer', titulo: 'Vergonha de pedir ajuda: resolver tudo sozinho cansa' },
  { tema: 'estudar e esquecer tudo', dor: 'estudo estudo e nao lembro de nada na hora da prova', angulo: 'por que reler nao fixa e o que faz a memoria guardar', sensacao: 'lembrar e treino de recuperacao, nao talento', keyword: 'estudo e esqueco tudo como lembrar', titulo: 'Estudo e esqueco tudo: reler nao fixa na memoria' },
  { tema: 'medo de decepcionar os pais', dor: 'tenho medo de decepcionar meus pais com minhas escolhas', angulo: 'como separar gratidao de obediencia eterna', sensacao: 'honrar os pais nao exige viver a vida deles', keyword: 'medo de decepcionar meus pais', titulo: 'Medo de decepcionar meus pais: gratidao nao e obediencia' },
  { tema: 'trabalhar muito e ganhar pouco', dor: 'trabalho o dia todo e o dinheiro nunca sobra', angulo: 'a diferenca entre estar ocupado e construir renda', sensacao: 'esforco sem direcao cansa e nao paga', keyword: 'trabalho muito e ganho pouco o que fazer', titulo: 'Trabalho muito e ganho pouco: ocupado nao e construir renda' },
  { tema: 'culpa por gastar consigo', dor: 'sinto culpa quando gasto dinheiro comigo', angulo: 'de onde vem a culpa e como cuidar de si sem se sabotar', sensacao: 'cuidar de si nao e egoismo', keyword: 'sinto culpa por gastar dinheiro comigo', titulo: 'Culpa por gastar dinheiro comigo: cuidar de si nao e egoismo' },
  { tema: 'comecar a dieta e abandonar', dor: 'comeco a dieta na segunda e abandono na quarta', angulo: 'por que a restricao quebra e o que sustenta a mudanca', sensacao: 'o problema nao e falta de vergonha na cara', keyword: 'comeco a dieta e desisto sempre', titulo: 'Comeco a dieta e desisto sempre: o que sustenta a mudanca' },
  { tema: 'medo de envelhecer sem conquistar nada', dor: 'tenho medo de envelhecer e nao ter conquistado nada', angulo: 'como transformar o medo do tempo em plano de hoje', sensacao: 'ainda da tempo de construir, um ano de cada vez', keyword: 'medo de envelhecer sem conquistar nada', titulo: 'Medo de envelhecer sem conquistar nada: plano para hoje' },
  { tema: 'nao conseguir falar o que sente', dor: 'nao consigo falar o que sinto e guardo tudo', angulo: 'por que a palavra trava e como comecar a conversa dificil', sensacao: 'guardar tudo cobra juros no corpo', keyword: 'nao consigo falar o que sinto', titulo: 'Nao consigo falar o que sinto: por que a palavra trava' },
  { tema: 'trabalhar em pe o dia todo com pernas inchadas', dor: 'chegar em casa com pernas pesadas e inchadas depois do turno em pe', angulo: 'o corpo paga a conta do turno antes da cabeca entender', sensacao: 'peso nas pernas e vontade de sentar no chao', keyword: 'trabalhar em pe o dia todo pernas inchadas', titulo: 'Trabalhar em pe o dia todo e chegar com as pernas inchadas' },
  { tema: 'onibus lotado para ir ao trabalho', dor: 'passar horas em pe no onibus lotado antes mesmo de comecar o expediente', angulo: 'o expediente comeca no ponto de onibus', sensacao: 'aperto no peito e camisa suada cedo', keyword: 'onibus lotado ir trabalhar cansado', titulo: 'Onibus lotado de manha: chegar menos destruido ao servico' },
  { tema: 'turno da noite e alimentacao baguncada', dor: 'trabalhar a noite e comer qualquer coisa na madrugada', angulo: 'a marmita das tres da manha decide o resto do dia', sensacao: 'estomago pesado e sono trocado', keyword: 'trabalhar a noite o que comer madrugada', titulo: 'Trabalhar a noite e comer mal na madrugada: ajustes simples' },
  { tema: 'plantao 12 por 36 e dia de folga perdido', dor: 'sair do plantao 12 por 36 e dormir o dia inteiro da folga', angulo: 'a folga que vira recuperacao e nao descanso', sensacao: 'sensacao de vida pausada', keyword: 'plantao 12x36 dormir folga inteira', titulo: 'Plantao 12 por 36 e dormir a folga inteira: por que acontece' },
  { tema: 'trabalho bracal com dor nas costas', dor: 'levantar peso no trabalho e acordar com as costas travadas', angulo: 'a lombar avisa antes do salario cair', sensacao: 'dor ao amarrar o tenis', keyword: 'dor nas costas trabalho pesado levantar peso', titulo: 'Dor nas costas de quem levanta peso no trabalho: sinais que pedem' },
  { tema: 'primeiro emprego sem saber fazer nada', dor: 'comecar no primeiro emprego e nao entender as tarefas basicas', angulo: 'ninguem ensina o obvio no primeiro dia', sensacao: 'trava ao perguntar o basico', keyword: 'primeiro emprego nao sei fazer nada', titulo: 'Primeiro emprego e a sensacao de nao saber nada: o que aprender' },
  { tema: 'voltar ao trabalho depois de licenca medica', dor: 'voltar de licenca e sentir o corpo fora do ritmo do servico', angulo: 'o retorno cobra mais que a ausencia', sensacao: 'cansaco fora de hora e corpo estranho', keyword: 'voltar trabalhar depois licenca medica cansado', titulo: 'Voltar ao trabalho depois da licenca medica: como retomar o ritmo' },
  { tema: 'salario atrasado e contas vencendo', dor: 'salario atrasar e boleto vencer antes do dinheiro cair', angulo: 'o atraso da empresa vira juro na sua casa', sensacao: 'aperto ao abrir o aplicativo do banco', keyword: 'salario atrasado contas vencendo o que fazer', titulo: 'Salario atrasado e contas vencendo: ordem pratica para negociar' },
  { tema: 'trabalhar sabado e domingo sem folga certa', dor: 'trabalhar fins de semana seguidos e perder a nocao dos dias', angulo: 'quando todo dia parece segunda', sensacao: 'corpo presente e cabeca longe', keyword: 'trabalhar sabado domingo sem folga cansado', titulo: 'Trabalhar sabado e domingo sem folga certa: como proteger descanso' },
  { tema: 'curriculo enviado e nenhuma resposta', dor: 'mandar curriculo para varias vagas e nao receber retorno', angulo: 'o silencio das empresas tambem cansa', sensacao: 'espera que vira duvida sobre o proprio valor', keyword: 'mando curriculo e ninguem responde', titulo: 'Mandar curriculo e ninguem responder: o que revisar antes' },
  { tema: 'trabalho repetitivo e dor no punho', dor: 'digitar ou repetir o mesmo movimento e sentir dor no punho', angulo: 'o movimento pequeno repetido mil vezes', sensacao: 'formigamento ao segurar o celular', keyword: 'dor no punho trabalho repetitivo digitando', titulo: 'Dor no punho de trabalho repetitivo: pausas e ajustes que ajudam' },
  { tema: 'emprego longe de casa e trajeto longo', dor: 'morar longe do emprego e gastar boa parte do dia no caminho', angulo: 'o trajeto come o salario e o sono', sensacao: 'chegar em casa so para dormir', keyword: 'trabalho longe de casa trajeto longo cansaco', titulo: 'Trabalho longe de casa: como calcular se o salario compensa' },
  { tema: 'ser cobrado por resultado sem material de trabalho', dor: 'ser cobrado por entrega sem ferramenta nem material suficiente', angulo: 'cobrar resultado sem dar condicao', sensacao: 'raiva contida ao improvisar todo dia', keyword: 'cobrado resultado sem ferramenta trabalho', titulo: 'Ser cobrado por resultado sem material para trabalhar: como' },
  { tema: 'bico com renda que muda todo mes', dor: 'viver de bico e nao saber quanto entra no mes seguinte', angulo: 'mes bom nao garante o proximo', sensacao: 'inseguranca ao fazer compra grande', keyword: 'renda de bico instavel como organizar', titulo: 'Renda de bico que muda todo mes: como montar o mes pelo' },
  { tema: 'conta de luz alta no fim do mes', dor: 'conta de luz subir e apertar o orcamento da casa', angulo: 'o chuveiro e a geladeira na mesma fatura', sensacao: 'susto ao abrir a conta', keyword: 'conta de luz muito alta o que fazer', titulo: 'Conta de luz muito alta: onde costuma estar o gasto e' },
  { tema: 'pagar so o minimo do cartao', dor: 'pagar o minimo do cartao e ver a divida crescer', angulo: 'o minimo que mantem a divida viva', sensacao: 'aperto ao abrir a fatura', keyword: 'pagar minimo cartao divida cresce', titulo: 'Pagar so o minimo do cartao: por que a divida cresce' },
  { tema: 'aluguel consumindo metade do salario', dor: 'aluguel levar metade do salario todo mes', angulo: 'morar bem ou sobrar para viver', sensacao: 'aperto logo depois do dia do aluguel', keyword: 'aluguel metade do salario o que fazer', titulo: 'Aluguel levando metade do salario: contas honestas para decidir' },
  { tema: 'mercado mais caro com a mesma lista', dor: 'fazer a mesma compra de mercado e pagar bem mais caro', angulo: 'a lista igual e o carrinho menor', sensacao: 'frustracao no caixa', keyword: 'mercado caro mesma lista compra mes', titulo: 'Mesma lista de mercado cada vez mais cara: trocas que economizam' },
  { tema: 'remedio caro todo mes na farmacia', dor: 'remedio de uso continuo pesar no orcamento todo mes', angulo: 'a farmacia virou conta fixa', sensacao: 'escolha entre remedio e outra conta', keyword: 'remedio caro todo mes como economizar', titulo: 'Remedio caro todo mes: generico, farmacia popular e perguntas' },
  { tema: 'moto ou carro que quebra sem reserva', dor: 'veiculo quebrar de repente e nao ter dinheiro para o conserto', angulo: 'o conserto que para o trabalho junto', sensacao: 'desespero ao ouvir o orcamento da oficina', keyword: 'carro quebrou sem dinheiro conserto', titulo: 'Carro ou moto quebrou sem reserva: como priorizar o reparo e nao' },
  { tema: 'emprestimo consignado descontando da folha', dor: 'consignado descontar da folha e sobrar pouco do salario', angulo: 'o desconto que chega antes do salario', sensacao: 'sensacao de trabalhar para o banco', keyword: 'emprestimo consignado desconto folha sobra pouco', titulo: 'Consignado comendo a folha: como enxergar o custo total e renegociar' },
  { tema: 'nome negativado e credito negado', dor: 'ter o nome negativado e ouvir nao em toda compra a prazo', angulo: 'o nao na loja na frente dos outros', sensacao: 'constrangimento no caixa', keyword: 'nome sujo credito negado como limpar', titulo: 'Nome negativado e credito negado: ordem realista para limpar' },
  { tema: 'comprar fiado na mercearia do bairro', dor: 'comprar fiado na mercearia e a conta crescer no caderno', angulo: 'o caderno da mercearia conhece seu mes', sensacao: 'constrangimento ao pedir mais um item', keyword: 'comprar fiado mercearia conta alta', titulo: 'Comprar fiado na mercearia: como fechar o caderno sem perder' },
  { tema: 'conserto urgente em casa sem dinheiro guardado', dor: 'vazamento ou telha quebrada aparecer sem dinheiro guardado', angulo: 'a casa cobra sem avisar', sensacao: 'agua pingando e bolso vazio', keyword: 'conserto urgente casa sem dinheiro', titulo: 'Conserto urgente em casa sem reserva: o que resolver hoje, o' },
  { tema: 'material escolar e uniforme no inicio do ano', dor: 'material escolar e uniforme apertarem o mes de janeiro', angulo: 'janeiro cobra tudo de uma vez', sensacao: 'lista da escola maior que o bolso', keyword: 'material escolar caro inicio ano economizar', titulo: 'Material escolar caro em janeiro: onde cortar sem deixar a crianca' },
  { tema: 'dividir conta em restaurante com pouco dinheiro', dor: 'sair com amigos e a conta do restaurante passar do planejado', angulo: 'pedir o prato mais barato fingindo preferencia', sensacao: 'constrangimento ao ver a conta', keyword: 'conta restaurante cara pouco dinheiro amigos', titulo: 'Conta do restaurante maior que o bolso: como sair com amigos' },
  { tema: 'emprestimo de aplicativo com juros altos', dor: 'pegar emprestimo em aplicativo e os juros comerem o salario', angulo: 'o dinheiro rapido que cobra caro depois', sensacao: 'alivio curto e aperto longo', keyword: 'emprestimo aplicativo juros altos divida', titulo: 'Emprestimo de aplicativo com juros altos: como comparar o custo' },
  { tema: 'contas fixas maiores que a renda do mes', dor: 'somar contas fixas e perceber que passam da renda', angulo: 'a conta que nao fecha nem cortando o cafe', sensacao: 'sensacao de correr atras do prejuizo', keyword: 'contas fixas maiores que salario', titulo: 'Contas fixas maiores que a renda: por onde comecar quando cortar' },
  { tema: 'estudar para concurso depois do expediente', dor: 'chegar do trabalho e ainda ter que estudar para concurso', angulo: 'a apostila depois do turno', sensacao: 'olhos pesando na primeira pagina', keyword: 'estudar concurso depois trabalho cansado', titulo: 'Estudar para concurso depois do expediente: sessao curta que rende' },
  { tema: 'edital de concurso enorme para comecar', dor: 'abrir o edital e nao saber por onde comecar a estudar', angulo: 'cem paginas antes da primeira aula', sensacao: 'trava diante da lista de materias', keyword: 'edital concurso enorme por onde comecar', titulo: 'Edital enorme de concurso: como transformar a lista de materias em' },
  { tema: 'nota baixa em simulado de concurso', dor: 'fazer simulado e tirar nota bem abaixo do esperado', angulo: 'o simulado mostra o que a aula esconde', sensacao: 'desanimo ao corrigir a prova', keyword: 'nota baixa simulado concurso o que fazer', titulo: 'Nota baixa no simulado: como ler os erros para estudar o' },
  { tema: 'base fraca em matematica para prova', dor: 'travar em matematica basica estudando para prova ou concurso', angulo: 'a conta simples que trava a questao inteira', sensacao: 'constrangimento ao errar conta de escola', keyword: 'base fraca matematica concurso como recuperar', titulo: 'Base fraca em matematica: o caminho de volta pelo basico sem voltar' },
  { tema: 'ler lei seca e nao entender nada', dor: 'ler texto de lei e nao entender o que esta escrito', angulo: 'cada artigo parece outra lingua', sensacao: 'leitura que nao vira resposta', keyword: 'ler lei seca nao entendo concurso', titulo: 'Ler lei seca e nao entender nada: traducao pratica do juridiques' },
  { tema: 'voltar a estudar depois de anos parado', dor: 'voltar a estudar adulto depois de anos longe da escola', angulo: 'a cabeca de adulto na carteira de novo', sensacao: 'estranheza ao abrir o caderno', keyword: 'voltar estudar depois anos parado adulto', titulo: 'Voltar a estudar depois de anos parado: ritmo de adulto' },
  { tema: 'aprender ingles adulto com trava para falar', dor: 'estudar ingles adulto e travar na hora de falar', angulo: 'entende a serie mas nao abre a boca', sensacao: 'constrangimento com a pronuncia', keyword: 'aprender ingles adulto trava falar', titulo: 'Ingles de adulto com trava para falar: pratica curta para destravar' },
  { tema: 'redacao travada na folha em branco', dor: 'sentar para escrever redacao e nao sair da primeira linha', angulo: 'a primeira frase e a parte mais pesada', sensacao: 'folha branca olhando de volta', keyword: 'redacao folha em branco nao consigo comecar', titulo: 'Folha em branco na redacao: como montar o esqueleto do texto antes' },
  { tema: 'interpretacao de texto errando questao facil', dor: 'errar questao de interpretacao que parecia facil na prova', angulo: 'a alternativa certa estava no texto', sensacao: 'raiva ao ver o gabarito', keyword: 'erro interpretacao texto prova concurso', titulo: 'Errar interpretacao de texto em questao facil: voltar ao trecho' },
  { tema: 'curso online comprado e parado na metade', dor: 'curso online ficar parado na metade e o acesso vencendo', angulo: 'a aula pausada ha meses', sensacao: 'incomodo ao ver o icone do curso', keyword: 'curso online parado metade retomar', titulo: 'Curso online parado na metade: como retomar pelo ponto util e nao' },
  { tema: 'banca do concurso muda o estilo da prova', dor: 'banca nova mudar o estilo das questoes do concurso', angulo: 'a prova antiga nao parece mais a mesma', sensacao: 'inseguranca ao trocar de material', keyword: 'banca concurso mudou estilo prova', titulo: 'Banca trocou e o estilo da prova mudou: o que ajustar no' },
  { tema: 'revisao de materia acumulada antes da prova', dor: 'materia acumulada para revisar a poucos dias da prova', angulo: 'revisar tudo vira nao revisar nada', sensacao: 'pilha de resumos sem ordem', keyword: 'revisao acumulada antes prova concurso', titulo: 'Revisao acumulada antes da prova: como definir o que revisar quando' },
  { tema: 'dormir tarde e acordar cedo todo dia', dor: 'dormir tarde e acordar cedo com o corpo pesado', angulo: 'cinco horas de sono viram rotina', sensacao: 'cabeca pesada no cafe da manha', keyword: 'dormir tarde acordar cedo cansado', titulo: 'Dormir tarde e acordar cedo todo dia: o que da para recuperar' },
  { tema: 'acordar varias vezes durante a noite', dor: 'acordar varias vezes a noite e levantar sem descanso', angulo: 'a noite picada nao descansa', sensacao: 'cansaco mesmo dormindo cedo', keyword: 'acordo varias vezes noite nao descanso', titulo: 'Acordar varias vezes durante a noite: causas comuns e o que observar' },
  { tema: 'sono pesado depois do almoco no trabalho', dor: 'sono bater forte depois do almoco no meio do expediente', angulo: 'a tarde comeca com o olho fechando', sensacao: 'luta para nao cochilar na cadeira', keyword: 'sono depois almoco trabalho o que fazer', titulo: 'Sono depois do almoco no trabalho: ajustes de prato, luz e pausa' },
  { tema: 'cafe em excesso e mao tremendo', dor: 'tomar cafe o dia todo e ficar com a mao tremendo', angulo: 'o cafe que segura e depois cobra', sensacao: 'tremor e coracao acelerado', keyword: 'cafe demais mao tremendo cansaco', titulo: 'Cafe o dia todo para aguentar o cansaco: onde o remedio vira' },
  { tema: 'dormir no onibus e perder o ponto', dor: 'cochilar no onibus e acordar depois do ponto', angulo: 'o sono cobra no trajeto', sensacao: 'susto ao acordar longe de casa', keyword: 'dormir onibus perder ponto cansado', titulo: 'Dormir no onibus e perder o ponto: sinal de sono atrasado' },
  { tema: 'louca acumulada na pia todo dia', dor: 'louca acumular na pia e a cozinha virar peso visual', angulo: 'a pia cheia chama o resto da bagunca', sensacao: 'cansaco so de olhar a cozinha', keyword: 'louca acumulada pia rotina casa', titulo: 'Louca acumulada na pia todo dia: sistema de dez minutos para' },
  { tema: 'roupa acumulada para lavar e passar', dor: 'roupa suja e limpa acumularem sem lugar na rotina', angulo: 'a cadeira que vira guarda roupa', sensacao: 'incomodo com a pilha no quarto', keyword: 'roupa acumulada lavar passar rotina', titulo: 'Roupa acumulada para lavar e guardar: fluxo simples para a pilha nao' },
  { tema: 'olhos ardendo de tela no fim do dia', dor: 'olhos arderem depois de horas de tela no trabalho e no celular', angulo: 'a tela do trabalho e a tela do descanso', sensacao: 'ardencia e visao embaracada a noite', keyword: 'olhos ardendo tela trabalho cansaco', titulo: 'Olhos ardendo de tela no fim do dia: pausas e ajustes' },
  { tema: 'chegar em casa sem energia nem para o banho', dor: 'chegar em casa tao cansado que ate o banho parece tarefa', angulo: 'o sofa captura antes do chuveiro', sensacao: 'corpo mole e roupa do trabalho no corpo', keyword: 'chegar casa sem energia cansado banho', titulo: 'Chegar em casa sem energia nem para o banho: sequencia minima' },
  { tema: 'tristeza no domingo a noite pensando na segunda', dor: 'domingo a noite bater um peso pensando na segunda feira', angulo: 'o domingo acaba antes de acabar', sensacao: 'aperto no peito no fim da tarde', keyword: 'tristeza domingo noite segunda trabalho', titulo: 'Peso no domingo a noite pensando na segunda: o que preparar' },
  { tema: 'cochilo da tarde que atrapalha a noite', dor: 'cochilar a tarde e depois nao conseguir dormir a noite', angulo: 'o cochilo que rouba a noite', sensacao: 'sono trocado e manha pesada', keyword: 'cochilo tarde atrapalha sono noite', titulo: 'Cochilo da tarde que atrapalha a noite: duracao e horario' },
  { tema: 'ronco alto e sono picado do casal', dor: 'ronco alto acordar quem dorme junto varias vezes', angulo: 'um ronca e o outro nao dorme', sensacao: 'cansaco dos dois na mesma cama', keyword: 'ronco alto sono picado casal', titulo: 'Ronco alto picando o sono do casal: o que testar em casa' },
  { tema: 'casa baguncada e cabeca pesada ao chegar', dor: 'chegar em casa baguncada e sentir a cabeca mais pesada', angulo: 'a bagunca recebe voce na porta', sensacao: 'vontade de sair de novo', keyword: 'casa baguncada cansaco rotina arrumar', titulo: 'Casa baguncada pesando na cabeca ao chegar: arrumacao minima nos' },
  { tema: 'vergonha do sotaque ao falar com desconhecidos', dor: 'mudar o jeito de falar para nao ser zoado', angulo: 'a voz que voce esconde e a sua origem', sensacao: 'apertar a garganta antes de abrir a boca', keyword: 'vergonha do sotaque', titulo: 'Vergonha do seu sotaque: voce nao fala errado, voce fala de onde' },
  { tema: 'vergonha da casa simples ao receber visita', dor: 'inventar desculpa para ninguem entrar na sua casa', angulo: 'casa limpa e simples nao pede desculpa', sensacao: 'olhar a sala com os olhos da visita', keyword: 'vergonha da casa simples', titulo: 'Vergonha de receber visita em casa: sua casa nao precisa parecer outra' },
  { tema: 'vergonha de repetir a mesma roupa nas fotos', dor: 'apagar foto boa porque a blusa ja apareceu antes', angulo: 'quem repara na roupa repetida nao esta olhando para voce', sensacao: 'se esconder atras da camera do grupo', keyword: 'vergonha de repetir roupa', titulo: 'A mesma roupa em toda foto: repetir roupa nao e passar vergonha' },
  { tema: 'vergonha de sorrir e mostrar os dentes', dor: 'rir com a mao na boca em toda foto de familia', angulo: 'o sorriso contido aparece mais que o dente torto', sensacao: 'travar a boca no meio da risada', keyword: 'vergonha de sorrir dentes', titulo: 'Rir com a mao na boca: seu sorriso nao precisa ser perfeito' },
  { tema: 'vergonha de chorar na frente dos outros', dor: 'engolir o choro no trabalho e desabar no banheiro', angulo: 'chorar na frente de alguem nao te faz fraco', sensacao: 'olho ardendo e voce fingindo que e alergia', keyword: 'vergonha de chorar em publico', titulo: 'Segurar o choro ate o banheiro: chorar na frente dos outros nao' },
  { tema: 'vergonha de nao saber mexer no celular', dor: 'pedir para o filho resolver e ouvir suspiro de irritacao', angulo: 'nao saber um aplicativo nao apaga o que voce sabe da vida', sensacao: 'dedo parado na tela com gente olhando', keyword: 'vergonha de nao saber usar celular', titulo: 'Travar na tela do celular: nao saber um aplicativo nao te faz' },
  { tema: 'vergonha de errar uma palavra em voz alta', dor: 'trocar a palavra numa reuniao e lembrar disso a noite toda', angulo: 'ninguem guardou seu erro alem de voce', sensacao: 'rosto quente e vontade de sumir da cadeira', keyword: 'vergonha de errar palavra falando', titulo: 'Errou uma palavra falando: so voce continua lembrando disso' },
  { tema: 'vergonha do sobrenome que vira piada', dor: 'ouvir piada com seu nome desde a escola e rir sem graca', angulo: 'nome herdado carrega historia, nao piada pronta', sensacao: 'esperar a chamada torcendo para pularem seu nome', keyword: 'vergonha do sobrenome piada', titulo: 'Piada com seu sobrenome desde a escola: seu nome nao e piada' },
  { tema: 'irmao que se afastou sem briga nenhuma', dor: 'irmao que parou de ligar e ninguem sabe o motivo', angulo: 'afastamento sem briga tambem doi e pede um primeiro oi', sensacao: 'ver o nome dele no celular e nao chamar', keyword: 'irmao se afastou da familia', titulo: 'Irmao se afastou da familia: silencio tambem distancia' },
  { tema: 'mae que so liga para cobrar e criticar', dor: 'atender a ligacao da mae ja esperando a reclamacao', angulo: 'amar a mae e cansar da cobranca podem morar juntos', sensacao: 'ombro tenso ao ver o nome dela na tela', keyword: 'mae so liga para cobrar', titulo: 'Sua mae so liga para cobrar: voce pode amar e ainda cansar' },
  { tema: 'pai presente em casa e distante na conversa', dor: 'morar anos com o pai e nao saber o que ele sente', angulo: 'presenca sem conversa deixa um vazio conhecido', sensacao: 'sentar na mesma mesa e nao ter assunto', keyword: 'pai distante emocionalmente', titulo: 'Pai distante na conversa: presenca nao e so estar em casa' },
  { tema: 'cuidar dos pais idosos e se sentir cansado', dor: 'cuidar da mae todo dia e sentir culpa por estar exausto', angulo: 'cansaco de quem cuida nao e falta de amor', sensacao: 'deitar e ouvir qualquer barulho como chamado', keyword: 'cansaco cuidar pais idosos', titulo: 'Cuidar da sua mae e estar exausto: cansaco nao e falta' },
  { tema: 'filho adolescente trancado no quarto', dor: 'bater na porta do filho e receber so um resmungo', angulo: 'porta fechada de adolescente nao e rejeicao final', sensacao: 'deixar o prato na porta e voltar sozinho para a cozinha', keyword: 'filho adolescente trancado quarto', titulo: 'Seu filho vive trancado no quarto: a porta fechada nao e' },
  { tema: 'briga de familia por heranca e pela casa', dor: 'irmaos brigando pela casa dos pais ainda vivos', angulo: 'casa dividida nao vale familia partida', sensacao: 'almoco de domingo virando reuniao de inventario', keyword: 'briga familia heranca casa', titulo: 'Briga pela casa dos seus pais: nenhum imovel vale a familia partida' },
  { tema: 'natal em familia fingindo que esta tudo bem', dor: 'sorrir na foto de natal depois de um ano de brigas', angulo: 'foto bonita nao obriga voce a fingir paz', sensacao: 'abracar quem te magoou com o corpo duro', keyword: 'natal familia fingindo tudo bem', titulo: 'Foto de natal sorrindo por fora: voce nao precisa fingir que esta' },
  { tema: 'ser o filho que resolve tudo na familia', dor: 'todo problema da familia cair no seu telefone', angulo: 'ser o responsavel oficial cobra um preco invisivel', sensacao: 'celular tocando e ja saber que e problema dos outros', keyword: 'filho que resolve tudo familia', titulo: 'Tudo na familia cai em voce: ser o que resolve tambem cansa' },
  { tema: 'sogra que opina na criacao do seu filho', dor: 'ouvir da sogra que voce cria seu filho errado', angulo: 'respeitar a sogra nao exige entregar a criacao', sensacao: 'sorrir por fora e ferver por dentro na visita', keyword: 'sogra opina criacao filho', titulo: 'Sua sogra opina em tudo no seu filho: respeito nao e entregar' },
  { tema: 'perceber que um irmao e o favorito dos pais', dor: 'ver o irmao receber elogio e ajuda que voce nunca recebeu', angulo: 'favoritismo dos pais fala deles, nao do seu valor', sensacao: 'engolir o choro quieto na mesa do almoco', keyword: 'irmao favorito dos pais', titulo: 'Seu irmao sempre foi o favorito: isso fala dos seus pais, nao' },
  { tema: 'voltar a morar na casa dos pais depois de adulto', dor: 'desfazer a mala no quarto antigo com vergonha dos vizinhos', angulo: 'voltar para a casa dos pais e recomeco, nao derrota', sensacao: 'ouvir a chave na porta e se sentir crianca de novo', keyword: 'voltar morar casa dos pais adulto', titulo: 'Voltou para a casa dos pais: recomecar nao apaga o que voce' },
  { tema: 'amigo que so aparece quando precisa de favor', dor: 'receber mensagem do amigo ja sabendo que vem pedido', angulo: 'amizade de uma via so aparece no pedido', sensacao: 'ver a notificacao e ja suspirar antes de abrir', keyword: 'amigo so aparece quando precisa', titulo: 'Amigo que so aparece pedindo favor: isso nao e amizade, e conveniencia' },
  { tema: 'vizinho barulhento que nao deixa dormir', dor: 'ouvir festa do vizinho na madrugada antes do trabalho', angulo: 'conversar na porta vale mais que bater na parede', sensacao: 'olho aberto no escuro contando a batida da musica', keyword: 'vizinho barulhento madrugada', titulo: 'Vizinho em festa na madrugada: bater na parede nao resolve' },
  { tema: 'colega de trabalho que leva o credito pelo seu servico', dor: 'ver o colega apresentar sua ideia como se fosse dele', angulo: 'registrar seu trabalho protege sem precisar brigar', sensacao: 'ouvir seu plano na boca de outro e ficar mudo', keyword: 'colega rouba credito trabalho', titulo: 'Seu colega levou o credito: ficar mudo ensina ele a repetir' },
  { tema: 'parceiro no celular durante o jantar', dor: 'jantar olhando para a testa de quem rola a tela', angulo: 'mesa sem celular e acordo pequeno que muda a noite', sensacao: 'falar e receber um aham sem olho levantar', keyword: 'parceiro celular mesa jantar', titulo: 'Jantar com quem so olha o celular: presenca nao se rola na' },
  { tema: 'ficar de fora do grupo de amigos no aplicativo', dor: 'descobrir que os amigos tem outro grupo sem voce', angulo: 'grupo sem voce doi, mas nao mede seu valor', sensacao: 'ver a foto do encontro que voce nao foi chamado', keyword: 'fora do grupo de amigos whatsapp', titulo: 'Fora do grupo de amigos: doer nao significa valer menos' },
  { tema: 'namoro que esfriou na rotina da casa', dor: 'morar junto e virar apenas colega de apartamento', angulo: 'rotina esfria, mas gesto pequeno reacende conversa', sensacao: 'deitar de costas um para o outro sem briga', keyword: 'namoro esfriou rotina', titulo: 'Viraram colegas de apartamento: rotina esfria, mas nao decide sozinha' },
  { tema: 'amigo que sumiu depois que voce teve filho', dor: 'amigos de festa desaparecerem depois do bebe nascer', angulo: 'filho muda a agenda e revela quem fica', sensacao: 'ver a foto da turma reunida sem te chamar', keyword: 'amigos sumiram depois filho', titulo: 'Os amigos sumiram depois do bebe: filho revela quem realmente fica' },
  { tema: 'vizinho que pede emprestado e nao devolve', dor: 'emprestar ferramenta e ter vergonha de cobrar de volta', angulo: 'cobrar o que e seu nao estraga vizinhanca boa', sensacao: 'precisar da furadeira e lembrar que esta na casa ao lado', keyword: 'vizinho nao devolve emprestado', titulo: 'Vizinho nao devolve o que pegou: cobrar nao e grosseria' },
  { tema: 'parceiro que ronca e voces dormem separados', dor: 'dormir no sofa para fugir do ronco e sentir distancia', angulo: 'cama separada por ronco nao precisa virar distancia', sensacao: 'acordar no sofa com o pescoco duro e magoa quieta', keyword: 'parceiro ronca dormir separado', titulo: 'Dormindo no sofa por causa do ronco: cama separada nao precisa virar' },
  { tema: 'chefe que so chama para reclamar', dor: 'ouvir seu nome no trabalho e ja esperar bronca', angulo: 'so receber reclamacao corroi ate quem faz bem feito', sensacao: 'estomago apertar ao ver a mensagem do chefe', keyword: 'chefe so reclama trabalho', titulo: 'Chefe so reclama no trabalho: ninguem rende so na bronca' },
  { tema: 'orar e sentir apenas silencio', dor: 'ajoelhar, falar com Deus e nao sentir resposta nenhuma', angulo: 'silencio na oracao nao prova abandono', sensacao: 'levantar do chao com a mesma angustia de antes', keyword: 'orar e nao sentir nada', titulo: 'Orar e sentir silencio: fe tambem atravessa dias secos' },
  { tema: 'ir ao culto e se sentir fora do lugar', dor: 'sentar no banco da igreja sem conhecer ninguem', angulo: 'sentir-se estranho no culto nao te faz menos crente', sensacao: 'segurar a biblia sem saber onde abrir', keyword: 'sentir fora lugar igreja', titulo: 'Estranho no banco da igreja: nao conhecer ninguem nao te afasta' },
  { tema: 'fe abalada depois de perder alguem querido', dor: 'perder a mae e nao conseguir agradecer por nada', angulo: 'luto e fe podem chorar na mesma oracao', sensacao: 'ouvir hino conhecido e sair no meio', keyword: 'fe abalada depois perda', titulo: 'Depois da perda, sua fe balancou: luto tambem cabe na oracao' },
  { tema: 'nao conseguir orar de tao cansado a noite', dor: 'deitar para orar e dormir no meio da frase', angulo: 'oracao curta de cansado tambem e oracao', sensacao: 'olho fechando com a culpa de nao ter terminado', keyword: 'cansado para orar noite', titulo: 'Cansado demais para orar a noite: fe em dias de exaustao' },
  { tema: 'duvidar da fe e ter receio de admitir em familia', dor: 'ter duvidas sobre Deus e esconder dos pais crentes', angulo: 'duvida escondida pesa mais que duvida falada', sensacao: 'cantar junto na mesa sem acreditar em tudo', keyword: 'duvidar da fe familia crente', titulo: 'Duvidando em silencio na familia crente: duvida escondida pesa o dobro' },
  { tema: 'agradecer pela ajuda concreta de um vizinho', dor: 'vizinho que carregou sua mudanca sem pedir nada', angulo: 'gratidao com nome e rosto muda o jeito de olhar a rua', sensacao: 'lembrar da mao estendida no dia do aperto', keyword: 'agradecer ajuda vizinho mudanca', titulo: 'O vizinho que carregou sua mudanca: gratidao boa tem nome e rosto' },
  { tema: 'pedir um sinal a Deus e nada mudar', dor: 'pedir sinal claro e a vida continuar igual', angulo: 'resposta que demora nao e resposta negada', sensacao: 'olhar para o ceu esperando qualquer coisa diferente', keyword: 'pedir sinal deus nada muda', titulo: 'Pediu um sinal e nada mudou: demora nao e o mesmo' },
  { tema: 'agradecer depois de um exame com resultado normal', dor: 'sair do laboratorio aliviado e lembrar de agradecer', angulo: 'alivio pequeno tambem merece agradecimento dito em voz alta', sensacao: 'respirar fundo na porta da clinica com o papel na mao', keyword: 'agradecer exame resultado normal', titulo: 'O exame deu normal: alivio pequeno tambem merece agradecimento' },
  { tema: 'fe herdada dos pais que nao parece sua', dor: 'repetir a religiao da familia sem nunca ter escolhido', angulo: 'fe herdada pode virar fe escolhida aos poucos', sensacao: 'rezar as palavras de sempre no automatico', keyword: 'fe herdada dos pais', titulo: 'Fe herdada dos pais: herdada nao precisa ser automatica' },
  { tema: 'agradecer pela comida simples numa mesa apertada', dor: 'arroz e ovo na mesa e vergonha de postar ou convidar', angulo: 'mesa simples com gente junto ja e fartura de outro tipo', sensacao: 'olhar o prato simples e ainda assim respirar aliviado', keyword: 'agradecer comida simples mesa', titulo: 'Arroz e ovo na mesa apertada: comida simples tambem e motivo' },
  { tema: 'acordar com o corpo pesado sem ter feito esforco', dor: 'levantar da cama como se tivesse carregado peso a noite', angulo: 'corpo pesado de manha pede escuta, nao bronca', sensacao: 'pe no chao frio e vontade de voltar para o lencol', keyword: 'acordar corpo pesado cansado', titulo: 'Acordou com o corpo pesado: seu corpo esta pedindo escuta, nao bronca' },
  { tema: 'roupa do armario que nao cabe mais', dor: 'provar a calca favorita e ela nao fechar', angulo: 'calca que nao fecha nao resume seu corpo inteiro', sensacao: 'botao aberto na frente do espelho do quarto', keyword: 'roupa nao cabe mais armario', titulo: 'A calca favorita nao fecha mais: uma peca nao resume seu corpo' },
  { tema: 'cabelo caindo no travesseiro e no ralo', dor: 'ver tufo de cabelo no banho e sentir um frio na barriga', angulo: 'cabelo no ralo assusta mais pelo espelho que pelo ralo', sensacao: 'passar a mao na cabeca conferindo o que sobrou', keyword: 'cabelo caindo travesseiro ralo', titulo: 'Cabelo no travesseiro e no ralo: o susto maior e no espelho' },
  { tema: 'costas doendo ao carregar sacola do mercado', dor: 'voltar do mercado parando no caminho com a sacola pesada', angulo: 'sacola pesada todo dia cobra das costas em silencio', sensacao: 'trocar a sacola de mao a cada esquina', keyword: 'dor costas carregar sacola mercado', titulo: 'Parando no caminho com a sacola: suas costas cobram o peso' },
  { tema: 'ficar sem folego subindo a escada do predio', dor: 'subir dois lances e precisar parar fingindo mexer no celular', angulo: 'parar na escada nao e vergonha, e sinal do corpo falando', sensacao: 'peito subindo e descendo atras da porta', keyword: 'sem folego subir escada', titulo: 'Parou na escada fingindo mexer no celular: seu corpo esta falando' },
  { tema: 'mao tremendo ao segurar a xicara na frente dos outros', dor: 'xicara batendo no pires na visita e todo mundo olhando', angulo: 'mao que treme na visita nao precisa virar espetaculo', sensacao: 'segurar a xicara com as duas maos para disfarcar', keyword: 'mao tremendo segurar xicara', titulo: 'A xicara batendo no pires: sua mao nao precisa virar espetaculo' },
  { tema: 'acordar as tres da manha e nao voltar a dormir', dor: 'olhar o relogio de madrugada e pensar em tudo que falta', angulo: 'madrugada acordado amplia problema pequeno', sensacao: 'teto escuro e cabeca girando sem parar', keyword: 'acordar tres manha nao dormir', titulo: 'Acordou as tres da manha: problema pequeno cresce no escuro' },
  { tema: 'manchas do sol nos bracos e vergonha de manga curta', dor: 'usar manga longa no calor para esconder as manchas', angulo: 'braco manchado conta anos de trabalho no sol', sensacao: 'suar de manga longa enquanto os outros estao de camiseta', keyword: 'manchas sol bracos manga curta', titulo: 'Manga longa no calor para esconder o braco: suas manchas contam sua' },
  { tema: 'fome de noite abrindo a geladeira sem saber o que quer', dor: 'abrir a geladeira de madrugada procurando algo sem nome', angulo: 'geladeira aberta de noite nem sempre e fome de comida', sensacao: 'luz da geladeira no rosto e nada apetecendo', keyword: 'fome noite abrir geladeira', titulo: 'Geladeira aberta de madrugada: nem sempre e fome de comida' },
  { tema: 'barriga depois da gravidez que nao volta ao que era', dor: 'olhar a barriga depois do bebe e nao se reconhecer', angulo: 'corpo que gerou vida nao deve desculpa a ninguem', sensacao: 'vestir a roupa antiga e sentir o corpo diferente', keyword: 'barriga depois gravidez corpo', titulo: 'Sua barriga depois do bebe: corpo que gerou vida nao pede desculpa' },
  { tema: 'celular primeira coisa ao acordar', dor: 'acordo e pego o celular antes mesmo de levantar da cama', angulo: 'o que os primeiros minutos de tela fazem com o resto da manha e uma troca simples para comecar o dia', sensacao: 'a manha pode comecar sua, nao da tela', keyword: 'acordo e pego o celular o que fazer', titulo: 'Acordo e pego o celular: o dia comeca na tela alheia' },
  { tema: 'rolar a tela na cama e perder o sono', dor: 'deito para dormir e fico rolando a tela ate passar da hora do sono', angulo: 'por que o dedo continua mesmo com o olho pesando e como encerrar o dia sem brigar com o aparelho', sensacao: 'dormir na hora que voce escolheu e possivel', keyword: 'fico no celular na cama e perco o sono', titulo: 'Tela na cama e sono perdido: por que voce nao larga' },
  { tema: 'abrir o aplicativo sem saber o motivo', dor: 'abro o celular e nem lembro o que eu ia fazer nele', angulo: 'o gesto automatico de desbloquear e como perceber o momento exato em que ele acontece', sensacao: 'perceber o gesto ja devolve parte do controle', keyword: 'abro o celular sem saber porque', titulo: 'Abro o celular sem saber porque: dedo aprendeu o caminho' },
  { tema: 'celular vibrando no bolso sem notificacao', dor: 'sinto o celular vibrar no bolso mas nao chegou nada', angulo: 'por que o corpo aprende a esperar aviso e o que reduz essa vigilancia constante', sensacao: 'seu bolso pode ficar quieto de novo', keyword: 'sinto o celular vibrar sem notificacao', titulo: 'Voce sente o celular vibrar sem ter notificacao? Por que o corpo' },
  { tema: 'galeria lotada de prints e fotos repetidas', dor: 'minha galeria esta lotada de prints e nao acho foto nenhuma quando preciso', angulo: 'como limpar a galeria em blocos curtos sem apagar o que importa', sensacao: 'achar a foto certa em segundos muda o uso do celular', keyword: 'galeria do celular lotada de prints como organizar', titulo: 'Sua galeria esta lotada de prints e voce nao acha nada? Como' },
  { tema: 'bateria acabando longe de tomada', dor: 'a bateria esta acabando na rua e fico aflito sem carregador', angulo: 'por que a bateria baixa gera tanta aflicao e o que preparar antes de sair de casa', sensacao: 'sair sem depender de tomada e um alivio real', keyword: 'bateria do celular acabando na rua aflicao', titulo: 'A bateria acabando na rua te deixa aflito? Por que isso pesa' },
  { tema: 'soneca do alarme repetida toda manha', dor: 'aperto a soneca do alarme varias vezes e levanto correndo todo dia', angulo: 'o que a soneca repetida faz com o corpo e como acordar de uma vez sem sofrimento extra', sensacao: 'levantar na primeira chamada muda o tom do dia', keyword: 'aperto soneca varias vezes como acordar', titulo: 'Voce aperta a soneca varias vezes e levanta correndo? O que isso' },
  { tema: 'mensagens nao lidas acumuladas nos grupos', dor: 'os grupos acumulam centenas de mensagens nao lidas e sinto culpa de nao acompanhar', angulo: 'por que ninguem acompanha tudo e como sair do acumulo sem ofender ninguem', sensacao: 'grupo nao e obrigacao de leitura integral', keyword: 'muitas mensagens nao lidas nos grupos culpa', titulo: 'Os grupos acumulam mensagens e voce sente culpa de nao ler? Por' },
  { tema: 'celular no banheiro e o tempo some', dor: 'entro no banheiro com o celular e quando vejo passou muito tempo', angulo: 'por que esse comodo vira esconderijo de tela e o que muda ao deixar o aparelho fora', sensacao: 'cinco minutos podem voltar a ser cinco minutos', keyword: 'fico muito tempo no banheiro com celular', titulo: 'Voce entra no banheiro com o celular e o tempo some? Por' },
  { tema: 'apagar o aplicativo e reinstalar dias depois', dor: 'apago o aplicativo jurando que acabou e reinstalo poucos dias depois', angulo: 'por que apagar no impulso nao sustenta e o que funciona melhor que a proibicao total', sensacao: 'reduzir com regra clara dura mais que apagar no calor do momento', keyword: 'apago o aplicativo e volto a instalar', titulo: 'Apago o aplicativo e volto: por que voce reinstala sempre' },
  { tema: 'comer olhando o celular sem sentir o gosto', dor: 'como olhando o celular e nem percebo o gosto da comida', angulo: 'o que a tela durante a refeicao faz com a saciedade e como voltar a sentir a comida', sensacao: 'a refeicao pode voltar a ser pausa de verdade', keyword: 'como olhando o celular sem perceber', titulo: 'Voce come olhando o celular e nem sente o gosto? O' },
  { tema: 'gaveta baguncada onde some documento', dor: 'preciso de um documento e reviro a gaveta baguncada sem achar nada', angulo: 'como montar um lugar unico para papeis importantes em uma tarde', sensacao: 'documento importante tem endereco fixo em casa', keyword: 'gaveta baguncada nao acho documento', titulo: 'Voce revira a gaveta e nao acha o documento? Como dar um' },
  { tema: 'roupa acumulada na cadeira do quarto', dor: 'a roupa usada acumula na cadeira do quarto e nunca volta para o armario', angulo: 'por que a cadeira vira deposito e o destino simples para roupa nem limpa nem suja', sensacao: 'a cadeira pode voltar a ser cadeira', keyword: 'roupa acumulada na cadeira do quarto', titulo: 'A roupa acumula na cadeira do quarto e nunca sai dali? Por' },
  { tema: 'geladeira com comida vencida e desperdicio', dor: 'abro a geladeira e encontro comida vencida que comprei e esqueci', angulo: 'por que a comida some no fundo da geladeira e como enxergar o que voce ja tem antes de comprar', sensacao: 'menos desperdicio comeca por enxergar a propria geladeira', keyword: 'comida vencida na geladeira desperdicio', titulo: 'Voce encontra comida vencida esquecida na geladeira? Por que ela' },
  { tema: 'armario cheio e nada para vestir', dor: 'meu armario esta cheio mas sinto que nao tenho nada para vestir', angulo: 'a diferenca entre quantidade de roupa e roupa que serve na sua vida de hoje', sensacao: 'armario bom e o que veste o seu dia real', keyword: 'armario cheio nada para vestir', titulo: 'Seu armario esta cheio e mesmo assim falta roupa para vestir? A' },
  { tema: 'papelada e contas acumuladas na entrada', dor: 'contas e papeis acumulam na mesa da entrada e viram uma pilha que evito olhar', angulo: 'como esvaziar a pilha separando pagar guardar e jogar fora sem gastar o sabado inteiro', sensacao: 'pilha de papel tem fim quando cada folha tem destino', keyword: 'contas e papeis acumulados em casa', titulo: 'Contas e papeis viraram uma pilha que voce evita olhar? Como' },
  { tema: 'casa so fica limpa quando vem visita', dor: 'so arrumo a casa direito quando sei que vem visita', angulo: 'por que o olhar do outro move o que o proprio bem estar nao move e como inverter isso', sensacao: 'sua casa merece o capricho que a visita recebe', keyword: 'so limpo a casa quando vem visita', titulo: 'Voce so arruma a casa quando vem visita? Por que o olhar' },
  { tema: 'comprar organizador e a bagunca continuar', dor: 'compro caixa organizadora achando que resolve e a bagunca continua igual', angulo: 'por que organizar sem descartar so esconde o excesso em caixas bonitas', sensacao: 'menos coisa organiza melhor que mais caixa', keyword: 'compro organizador e bagunca continua', titulo: 'Voce compra organizador e a bagunca continua? Por que caixa nova' },
  { tema: 'caixa da mudanca nunca desfeita', dor: 'mudei faz meses e ainda tem caixa fechada encostada no canto', angulo: 'o que a caixa fechada diz sobre o que voce nao usa e como decidir o destino dela', sensacao: 'caixa fechada por meses ja respondeu se faz falta', keyword: 'caixa de mudanca nunca desfeita meses', titulo: 'Tem caixa da mudanca fechada ha meses no canto? O que ela' },
  { tema: 'chave e carteira somem na hora de sair', dor: 'toda manha perco tempo procurando chave e carteira na hora de sair', angulo: 'por que objeto sem lugar fixo some justamente na pressa e o ponto unico de entrada', sensacao: 'sair de casa sem cacada diaria e possivel', keyword: 'perco chave e carteira toda manha', titulo: 'Voce procura chave e carteira toda manha na hora de sair? Por' },
  { tema: 'instrumento musical encostado no canto', dor: 'meu violao esta encostado no canto e faz tempo que nao toco nada', angulo: 'como voltar a tocar depois de anos sem comecar do zero nem se cobrar o nivel antigo', sensacao: 'o instrumento espera sem julgar o tempo parado', keyword: 'violao encostado voltar a tocar depois de anos', titulo: 'Seu instrumento esta encostado e voce nao toca ha tempos? Como' },
  { tema: 'estudo de idioma parado no aplicativo', dor: 'estudava idioma no aplicativo parei e sinto que esqueci tudo que aprendi', angulo: 'quanto realmente se perde na pausa e como reativar o que ficou guardado', sensacao: 'o que voce aprendeu nao evaporou por completo', keyword: 'parei de estudar idioma esqueci tudo', titulo: 'Voce parou o idioma e sente que esqueceu tudo? Quanto se perde' },
  { tema: 'canal de videos parado sem postar', dor: 'meu canal esta parado ha meses e nao sei como voltar a postar', angulo: 'o que muda na volta depois da pausa e o primeiro video simples que destrava o canal', sensacao: 'canal parado pode voltar com um video honesto', keyword: 'canal parado meses como voltar a postar', titulo: 'Seu canal esta parado ha meses sem postar? O que muda na' },
  { tema: 'reforma do quarto inacabada', dor: 'comecei a reforma do quarto e ela ficou pela metade com material espalhado', angulo: 'como fechar uma reforma parada separando o essencial do acabamento que pode esperar', sensacao: 'quarto utilizavel vale mais que reforma completa no papel', keyword: 'reforma do quarto inacabada metade', titulo: 'A reforma do quarto ficou pela metade com material espalhado? Como' },
  { tema: 'horta abandonada no quintal ou na varanda', dor: 'montei uma horta ela secou na minha ausencia e desanimei de replantar', angulo: 'o que a horta que secou ensina sobre tamanho certo para a sua rotina real', sensacao: 'horta pequena cuidada vence horta grande abandonada', keyword: 'horta secou desanimei replantar', titulo: 'Sua horta secou e voce desanimou de replantar? O tamanho certo' },
  { tema: 'projeto de programacao parado no computador', dor: 'meu projeto de programacao esta parado e nem lembro onde eu tinha parado', angulo: 'como reler o proprio codigo antigo e escolher a menor tarefa para voltar a andar', sensacao: 'projeto parado volta a andar pela menor tarefa possivel', keyword: 'projeto de programacao parado retomar', titulo: 'Seu projeto de programacao parou e voce nao lembra onde estava? Como' },
  { tema: 'material de desenho guardado sem uso', dor: 'comprei material de desenho e pintura e esta tudo guardado sem uso na gaveta', angulo: 'por que o material novo intimida e o primeiro desenho feio que libera o resto', sensacao: 'material foi feito para gastar nao para guardar', keyword: 'material de desenho guardado sem usar', titulo: 'Seu material de desenho esta guardado sem uso? Por que o material' },
  { tema: 'reserva de dinheiro gasta e recomeco da poupanca', dor: 'gastei a reserva que juntei com esforco e nao sei como recomecar a guardar', angulo: 'o que a reserva cumprida prova sobre voce e o primeiro valor pequeno que reinicia o cofre', sensacao: 'quem juntou uma vez sabe o caminho de volta', keyword: 'gastei minha reserva como recomecar a guardar', titulo: 'Reserva de dinheiro gasta: recomecar a poupanca sem vergonha' },
  { tema: 'sair da casa dos pais pela primeira vez', dor: 'vou sair da casa dos meus pais e nao sei por onde comecar a me virar', angulo: 'o minimo de casa comida e contas para os primeiros meses sem sufoco', sensacao: 'morar sozinho se aprende morando um mes de cada vez', keyword: 'sair da casa dos pais primeira vez dicas', titulo: 'Voce vai sair da casa dos pais e nao sabe por onde' },
  { tema: 'primeiro emprego e receio de errar tudo', dor: 'comecei no primeiro emprego e tenho receio de errar tudo na frente dos outros', angulo: 'o que todo iniciante erra no comeco e como perguntar sem parecer perdido', sensacao: 'ninguem espera que iniciante saiba tudo no primeiro mes', keyword: 'primeiro emprego receio de errar', titulo: 'Voce comecou no primeiro emprego com receio de errar tudo? O' },
  { tema: 'morar junto e adaptar a rotina a dois', dor: 'fui morar junto e a rotina a dois esta gerando atrito por coisa pequena', angulo: 'os combinados domesticos que evitam briga por louca banheiro e horario', sensacao: 'atrito pequeno se resolve com combinado claro', keyword: 'morar junto rotina a dois atrito', titulo: 'Morar junto esta gerando atrito por coisa pequena? Os combinados' },
  { tema: 'filho nasce e a rotina vira de cabeca para baixo', dor: 'meu filho nasceu e nao reconheco mais minha rotina nem meu sono', angulo: 'o que esperar dos primeiros meses e o que pode esperar sem culpa', sensacao: 'rotina nova se constroi no meio do cansaco mesmo', keyword: 'filho nasceu rotina mudou sono', titulo: 'Seu filho nasceu e a rotina virou de cabeca para baixo? O' },
  { tema: 'filho sai de casa e fica o quarto vazio', dor: 'meu filho saiu de casa e o quarto vazio me aperta o peito', angulo: 'o que fazer com o espaco e com o tempo que sobra quando o filho segue a vida dele', sensacao: 'quarto vazio tambem pode virar comeco de outra fase', keyword: 'filho saiu de casa quarto vazio', titulo: 'Seu filho saiu de casa e o quarto vazio aperta o peito' },
  { tema: 'primeiro mes de aposentadoria sem rotina', dor: 'me aposentei e os dias ficaram vazios sem a rotina do trabalho', angulo: 'como montar uma semana com sentido depois de decadas de horario fixo', sensacao: 'aposentadoria boa tem semana desenhada nao so tempo livre', keyword: 'aposentei dias vazios sem rotina', titulo: 'Aposentei e dias vazios sem rotina: montar a semana' },
  { tema: 'completar 30 anos com sensacao de atraso', dor: 'fiz 30 anos e sinto que estou atrasado em relacao ao que imaginei', angulo: 'de onde vem o roteiro de idade certa e o que os seus 30 realmente pedem agora', sensacao: '30 anos e comeco de muita coisa nao prazo vencido', keyword: 'fiz 30 anos sensacao de atraso', titulo: 'Voce fez 30 anos com sensacao de atraso? De onde vem esse' },
  { tema: 'corpo muda depois dos 40 anos', dor: 'depois dos 40 meu corpo mudou e o que funcionava antes nao funciona mais', angulo: 'o que muda de verdade no corpo e os ajustes de comida sono e treino que acompanham', sensacao: 'corpo novo pede ajuste nao castigo', keyword: 'corpo mudou depois dos 40 anos', titulo: 'Seu corpo mudou depois dos 40 e nada funciona como antes? O' },
  { tema: 'mudar de cidade sem conhecer ninguem', dor: 'mudei de cidade por trabalho e nao conheco ninguem aqui ainda', angulo: 'os primeiros lugares e rotinas que criam conhecidos numa cidade nova', sensacao: 'cidade nova vira sua aos poucos pela rotina', keyword: 'mudei de cidade nao conheco ninguem', titulo: 'Voce mudou de cidade e nao conhece ninguem ainda? Os primeiros' },
  { tema: 'vergonha de comer sozinho em restaurante', dor: 'tenho vergonha de sentar sozinho em restaurante achando que todos estao olhando', angulo: 'o que as pessoas ao redor realmente percebem e como aproveitar a refeicao sem pressa', sensacao: 'comer sozinho em publico e liberdade nao vexame', keyword: 'vergonha de comer sozinho em restaurante', titulo: 'Voce tem vergonha de comer sozinho em restaurante? O que os outros' },
  { tema: 'vergonha de entrar na academia primeira vez', dor: 'quero entrar na academia mas tenho vergonha de nao saber usar os aparelhos', angulo: 'o que todo iniciante sente no primeiro dia e como passar pela primeira semana', sensacao: 'todo mundo na academia ja foi o novato perdido', keyword: 'vergonha de entrar na academia primeira vez', titulo: 'Voce tem vergonha de entrar na academia sem saber os aparelhos? O' },
  { tema: 'tropecar na rua e achar que todos viram', dor: 'tropecei na rua e fiquei remoendo a vergonha achando que todos viram', angulo: 'por que a cena fica enorme na sua cabeca e pequena na memoria dos outros', sensacao: 'o tropeco dura segundos para quem viu', keyword: 'tropecei na rua vergonha remoendo', titulo: 'Voce tropecou na rua e ficou remoendo a vergonha? Por que' },
  { tema: 'vergonha de dancar em festa', dor: 'nas festas fico sentado porque tenho vergonha de dancar na frente dos outros', angulo: 'o que realmente chama atencao na pista e um jeito simples de entrar na danca', sensacao: 'quem danca torto se diverte igual', keyword: 'vergonha de dancar em festa', titulo: 'Voce fica sentado na festa com vergonha de dancar? O que realmente' },
  { tema: 'estranhar a propria voz em audio', dor: 'ouco minha voz gravada em audio e acho horrivel de vergonha', angulo: 'por que a voz gravada soa estranha para o dono e normal para todo mundo', sensacao: 'sua voz gravada so estranha para voce mesmo', keyword: 'odeio ouvir minha voz em audio', titulo: 'Voce ouve sua voz em audio e acha horrivel? Por que ela' },
  { tema: 'sair mal em foto de grupo', dor: 'saio mal em toda foto de grupo e evito aparecer nas fotos com amigos', angulo: 'o que faz uma foto ficar boa sem pose forcada e como parar de fugir da camera', sensacao: 'foto boa e registro de momento nao concurso', keyword: 'saio mal em foto de grupo vergonha', titulo: 'Voce sai mal em foto de grupo e foge da camera? O' },
  { tema: 'chegar atrasado e todos olharem', dor: 'quando chego atrasado num evento sinto todos os olhares em mim e quero sumir', angulo: 'como entrar atrasado com discrecao e o que os outros pensam de verdade', sensacao: 'entrar atrasado dura um minuto na atencao alheia', keyword: 'chegar atrasado evento vergonha olhares', titulo: 'Voce chega atrasado e sente todos os olhares em voce? Como entrar' },
  { tema: 'esquecer o nome de pessoa conhecida', dor: 'encontro pessoa conhecida e esqueco o nome dela na hora de apresentar', angulo: 'como sair da situacao com elegancia e truques simples para guardar nomes', sensacao: 'esquecer nome acontece com todo mundo', keyword: 'esqueci nome de pessoa conhecida apresentar', titulo: 'Voce esquece o nome de pessoa conhecida na hora de apresentar? Como' },
];

export function parseRemoved(removedRaw) {
  const pairs = [...String(removedRaw).matchAll(/"([^"]+)":\s*"([^"]+)"/g)].map(m => [m[1], m[2]]);
  return { removedSlugs: new Set(pairs.map(p => p[0])), pillars: new Set(pairs.map(p => p[1])) };
}
export function parseLivePosts(postsRaw, removedSlugs) {
  const posts = [];
  const re = /slug:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(postsRaw))) {
    const window = postsRaw.slice(m.index, m.index + 400);
    const t = window.match(/title:\s*"([^"]+)"/);
    if (t && !removedSlugs.has(m[1])) posts.push({ slug: m[1], title: t[1] });
  }
  return posts;
}
export function clusterHit(text) {
  const s = ' ' + slugify(text).replace(/-/g, ' ') + ' ';
  for (const [cluster, phrases] of Object.entries(CLUSTERS_COM_PILAR)) {
    if (phrases.some(p => s.includes(' ' + p + ' ') || s.includes(p))) return cluster;
  }
  return null;
}
export function themeBlocked(temaObj, livePosts) {
  const text = [temaObj.tema, temaObj.angulo, temaObj.keyword, temaObj.dor].filter(Boolean).join(' ');
  const cluster = clusterHit(text);
  if (cluster) return { blocked: true, reason: 'cluster com pilar: ' + cluster };
  for (const p of livePosts) {
    if (tooSimilar(temaObj.tema, p.title) || tooSimilar(temaObj.keyword || '', p.title)) {
      return { blocked: true, reason: 'parecido com vivo: ' + p.slug };
    }
  }
  return { blocked: false, reason: 'tema livre' };
}
export function pickFreeTheme(candidates, livePosts, startIdx = 0) {
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[(startIdx + i) % candidates.length];
    if (!themeBlocked(c, livePosts).blocked) return c;
  }
  return null;
}
export function isTwinTitle(title, livePosts, removedSlugs) {
  const slug = slugify(title);
  if (!slug) return { twin: true, reason: 'titulo vazio' };
  if (removedSlugs.has(slug)) return { twin: true, reason: 'slug removido na consolidacao' };
  for (const p of livePosts) {
    if (p.slug === slug) return { twin: true, reason: 'slug vivo: ' + p.slug };
    if (tooSimilar(title, p.title)) return { twin: true, reason: 'titulo parecido com vivo: ' + p.slug };
  }
  return { twin: false, reason: 'titulo livre' };
}
export function relatedLinks(newTitle, temaObj, livePosts, n = 3) {
  const words = titleWords([newTitle, temaObj?.tema, temaObj?.keyword].filter(Boolean).join(' '));
  const scored = livePosts
    .map(p => ({ ...p, score: [...titleWords(p.title + ' ' + p.slug)].filter(w => words.has(w)).length }))
    .sort((a, b) => b.score - a.score);
  const picked = scored.filter(p => p.score > 0).slice(0, n);
  // Nunca nasce orfao: sem sobreposicao, liga nos vivos mais recentes.
  for (const p of scored) { if (picked.length >= n) break; if (!picked.includes(p)) picked.push(p); }
  return picked
    .map(p => ({ slug: p.slug, anchor: 'Se essa dor conversa com voce, leia tambem: ' + p.title }));
}

// Validacao de titulo para clique honesto no Google. Nao promete CTR:
// barra o que os dados mostram que o Google reescreve/corta e o que
// quebra a regra da dor do dono.
const CLICKBAIT = ['voce nao vai acreditar','segredo revelado','chocante','milagre','nunca mais','para sempre','sem esforco','resultado garantido','o que ninguem te conta'];
export function validateTitle(title, keyword = '', dor = '') {
  const t = String(title || '').trim();
  const reasons = [];
  if (t.length < 30) reasons.push('curto demais: ' + t.length + ' caracteres');
  if (t.length > 70) reasons.push('longo demais, Google corta/reescreve: ' + t.length + ' caracteres');
  const words = t.split(/\s+/).filter(Boolean);
  if (words.length < 5 || words.length > 12) reasons.push('fora de 5 a 12 palavras: ' + words.length);
  if (/[\[\]]/.test(t)) reasons.push('colchetes: Google costuma remover/reescrever');
  const flat = ' ' + slugify(t).replace(/-/g, ' ') + ' ';
  for (const c of CLICKBAIT) if (flat.includes(c)) reasons.push('clickbait proibido: ' + c);
  const year = t.match(/\b(20\d{2})\b/);
  if (year && Number(year[1]) < new Date().getFullYear()) reasons.push('ano velho no titulo: ' + year[1]);
  const searchWords = titleWords([keyword, dor].filter(Boolean).join(' '));
  if (searchWords.size) {
    const titleSet = titleWords(t);
    const hits = [...searchWords].filter(w => titleSet.has(w)).length;
    if (hits < Math.min(2, searchWords.size)) reasons.push('sem a dor/busca no titulo');
    const head = titleWords(words.slice(0, 5).join(' '));
    if (![...searchWords].some(w => head.has(w))) reasons.push('dor fora das primeiras palavras');
  }
  const rawWords = slugify(t).split('-').filter(w => w.length > 2 && !STOP.has(w));
  const counts = {}; for (const w of rawWords) counts[w] = (counts[w] || 0) + 1;
  if (Object.values(counts).some(c => c >= 3)) reasons.push('palavra repetida demais no titulo');
  return { ok: reasons.length === 0, reasons, length: t.length, words: words.length };
}

// Minimo de palavras do corpo (ordem do dono 02/01/2027): artigo novo
// abaixo de 2500 palavras de corpo real e rejeitado e regenerado,
// igual a gemeo e titulo fraco. Nunca publicar abaixo nem truncado.
export const MIN_PALAVRAS_ARTIGO = 2500;
export function countBodyWords(article) {
  const body = String(article || '')
    .split('\n')
    .filter(l => !l.startsWith('# ') && !l.startsWith('RESUMO:') && l.trim() !== '')
    .join(' ')
    .replace(/^##\s+/gm, '');
  return body.split(/\s+/).filter(Boolean).length;
}
export function validateLength(article, min = MIN_PALAVRAS_ARTIGO) {
  const words = countBodyWords(article);
  return { ok: words >= min, words, min, reasons: words >= min ? [] : ['corpo com ' + words + ' palavras, minimo ' + min] };
}
