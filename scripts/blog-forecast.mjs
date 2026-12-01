const references = [
  ['P. Naur and B. Randell (eds.), Software Engineering: Report on a conference sponsored by the NATO Science Committee, Garmisch, 7 to 11 October 1968', 'https://www.scrummanager.com/files/nato1968e.pdf'],
  ['B. Boehm, C. Abts and S. Chulani, Software development cost estimation approaches: a survey (2000)', 'https://www2.seas.gwu.edu/~mlancast/cs254/usccse2000-505.pdf'],
  ['Agile Alliance, Planning Poker, glossary entry with the 2002 origin', 'https://agilealliance.org/glossary/planning-poker'],
  ['D. Bakardzhiev, #NoEstimates Project Planning Using Monte Carlo Simulation (2014)', 'https://www.infoq.com/articles/noestimates-monte-carlo/'],
  ['K. Moløkken and M. Jørgensen, A Review of Surveys on Software Effort Estimation (2003)', 'https://static.aminer.org/pdf/PDF/000/435/238/a_review_of_surveys_on_software_effort_estimation.pdf'],
  ['M. Jørgensen and K. Moløkken, How Large Are Software Cost Overruns? A Review of the 1994 CHAOS Report (2006)', 'https://web-backend.simula.no/sites/default/files/publications/Jorgensen.2006.4.pdf'],
  ['M. Jørgensen, K. H. Teigen and K. Moløkken, Better Sure than Safe? Overconfidence in Judgment Based Software Development Effort Prediction Intervals (2004)', 'https://web-backend.simula.no/sites/default/files/publications/SE.4.Joergensen.2004.a.pdf'],
  ['T. Gruschke and M. Jørgensen, Effort prediction intervals and outcome feedback (2007)', 'https://web-backend.simula.no/sites/default/files/publications/Gruschke.2007.1.pdf']
];
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function track(start, end, marker, color = '#efba70') {
  return `<span class="chart-track" aria-hidden="true"><svg viewBox="0 0 100 12" preserveAspectRatio="none"><rect x="${start}" y="2" width="${end - start}" height="8" fill="${color}"/>${marker === null ? '' : `<path d="M${marker} 0V12" fill="none" stroke="#f4f1eb" stroke-width="1.3" stroke-dasharray="3 2" vector-effect="non-scaling-stroke"/>`}</svg></span>`;
}
function item(label, value, graphical) {
  return `<li><div class="chart-label"><span>${escape(label)}</span><strong>${escape(value)}</strong></div>${graphical}</li>`;
}
function axis(ticks) {
  return `<div class="chart-axis" aria-hidden="true">${ticks.map(t => `<span>${t}</span>`).join('')}</div>`;
}
function charts(c) {
  const [a, an, tickets] = c.sample;
  const [b, bn, stopped, kept, target] = c.change;
  const [w, wn, pipeline, person, typical, most] = c.wait;
  const sample = [[50,-29,40],[100,-22,28],[400,-12,15]];
  const groups = [[pipeline,196,49,180,'49 min','3 h'],[person,334,108,805,'1 h 48 min','13 h 25 min']];
  return {
    sample: `<figure class="forecast-chart"><figcaption>${escape(a)}</figcaption><ul>${sample.map(([n,low,high]) => item(`${n} ${tickets}`, `−${-low}% / +${high}%`, track(50+low,50+high,50))).join('')}</ul>${axis(['−50%','0%','+50%'])}<small>${escape(an)}</small></figure>`,
    change: `<figure class="forecast-chart"><figcaption>${escape(b)}</figcaption><ul>${item(stopped,'58%',track(0,58,80,'#a3c1ce'))}${item(kept,'73%',track(0,73,80))}</ul>${axis(['0%','50%','100%'])}<span class="chart-key"><i aria-hidden="true"></i>${escape(target)} · 80%</span><small>${escape(bn)}</small></figure>`,
    wait: `<figure class="forecast-chart"><figcaption>${escape(w)}</figcaption>${groups.map(([name,n,m,p,ml,pl]) => `<div class="chart-group"><h3>${escape(name)} <span class="chart-sample">(${n} ${escape(tickets)})</span></h3><ul>${item(typical,ml,track(0,m/8.4,null,'#a3c1ce'))}${item(most,pl,track(0,p/8.4,null))}</ul></div>`).join('')}${axis(['0 h','7 h','14 h'])}<small>${escape(wn)}</small></figure>`
  };
}

// Sections are [id, heading, blocks]. A block is a paragraph (string), a bullet list (array)
// or an inline figure placeholder ({ figure: 'change' | 'wait' | 'sample' }).
const content = {
  en: {
    title: 'When will it be done?',
    subtitle: 'What 530 tickets taught us about predictable delivery',
    deck: 'Software delivery dates have always rested on someone\'s judgment. We tested whether a forecast built from recorded delivery history can do better, using seven weeks of our own work.',
    topic: 'Delivery forecasting',
    scope: '12 Oct – 29 Nov 2026 · One product, one repository',
    stats: [['530', 'tickets delivered in seven weeks'], ['8 in 10', 'finished inside the time the forecast promised'], ['1 week', 'of history before the forecast could be trusted']],
    sourceNote: 'Source of the 60 to 70% figure.',
    charts: {
      change: ['Did the forecast keep its promise after the process changed?', 'Share of the next 130 tickets that finished inside the promised time.', 'Stopped learning', 'Kept learning', 'Target'],
      wait: ['Time to deliver, by who merged', 'Both groups on one scale, from 0 to 14 hours.', 'Pipeline alone', 'Merged by a person', 'Typical ticket', '19 in 20 done within'],
      sample: ['How much does the P80 vary with the amount of history?', 'Middle 90% of the predicted P80 around the reference value in the resampling experiment. The same zero line and scale apply to all rows.', 'tickets'],
    },
    sections: [
      ['short-version', 'The short version', [[
        'Software delivery dates still come from expert judgment. Research shows that professionals who say they are 90% sure are right 60 to 70% of the time.',
        'An automated pipeline records every step of the work, so a forecast can come from measured history. We tested that on 530 tickets our own pipeline delivered in seven weeks.',
        'The forecast kept its word. When it said "80% sure", 8 in 10 tickets came in on time.',
        'It was useful early. After about a week of history it could be trusted. After two weeks it was steady enough to plan on.',
        'It has to keep learning. When our process changed, a forecast that had stopped learning kept its promise for 58% of tickets. One that kept learning kept it for 73%.',
        'The human step sets the limit. Work the pipeline merged on its own was almost always done within 3 hours. For work that waited for a person, that figure was over 13 hours.',
      ]]],
      ['question', 'The question every roadmap review asks', [
        'Every roadmap review I have sat in reaches the same moment. Someone asks when it will be done. An engineer names a date. Everybody in the room quietly adds a margin of their own.',
        'We have worked this way for almost sixty years. In 1968 a NATO conference was already discussing missed software schedules, and the phrase "software crisis" dates from that meeting. Since then the industry has tried formulas that turn the size of a system into person-months, then team rituals such as planning poker and story points, and then the idea of not estimating at all.',
        'None of it removed the guess. Surveys find that 60 to 80% of software projects run over, by 30 to 40% on average. And we misjudge our own uncertainty. When project leaders give a range they are 90% sure of, the real effort lands inside it only 60 to 70% of the time.',
        'That second finding is the expensive one. A late date is a problem. A date nobody knows how far to trust is a bigger one, because every plan built on it carries a margin that nobody has measured.',
      ]],
      ['record', 'What changes when the work leaves a record', [
        'In our pipeline, coding agents do the work. A ticket is picked up, built, checked by automated tests and review, and merged into the product. Nobody estimates anything.',
        'But every step leaves a timestamp. Each finished ticket becomes a fact about how long tickets take here.',
        'So the forecast changes shape. We stop saying "it will be done on Thursday". We say "eight in ten tickets like this are done within three hours". I will call that the promised time.',
        'Then we keep score, which human estimation almost never does. Every forecast is checked against what happened. If fewer than eight in ten tickets finish inside the promised time, the forecast widens its margins.',
      ]],
      ['tested', 'What we tested', [
        'We took every ticket our pipeline delivered into our main product between 12 October and 29 November 2026. That is 530 tickets in seven weeks. For each one we measured the time from the start of work to the merge.',
        'The typical ticket took 76 minutes. Eight in ten were done within 3 h 20 min. One in twenty took more than 11 hours.',
        'So even with machines doing the work, some tickets take far longer than the typical one. An average hides that. A range does not.',
        'We asked three questions. How much history does the forecast need before you can trust it? Does it hold up when the process changes? And does it matter whether a person is in the loop?',
      ]],
      ['history', 'A week of history is enough to start', [
        'We built the forecast from 50, 100 and 400 finished tickets, and scored it each time on tickets it had never seen. In all three cases about 8 in 10 new tickets finished inside the promised time. The forecast was honest from the start.',
        'What more history buys is a steadier forecast. With 50 tickets, the promised time could be about a third too short or too long, depending on which 50 tickets we happened to see. With 100 it was about a quarter. With 400, about an eighth.',
        'Our pipeline closed about eleven tickets a day. So it had enough history to stop guessing within a week, and enough to plan on within two.',
      ]],
      ['learning', 'A forecast has to keep learning', [
        'Next we replayed the seven weeks in order. Each ticket was forecast only from the tickets finished before it. Over the whole period, 80% of tickets finished inside their promised time. That is on target.',
        'But in the last ten days our process changed and tickets got slower. The typical time more than doubled. Two forecasts reacted very differently.',
        [
          'A forecast that stopped learning at ticket 400 kept its promise for only 58% of the tickets that followed.',
          'A forecast that kept learning, and widened its margins when it started to miss, kept it for 73%.',
        ],
        { figure: 'change' },
        'The lesson is uncomfortable. Four hundred tickets of the old process say little about the new one. More history does not protect you from change.',
      ]],
      ['human-step', 'The human step sets the limit', [
        'What had changed? Mostly, who merged the work.',
        'Some tickets were merged by the pipeline itself, seconds after passing its checks. The rest waited for a person. We compared the two groups.',
        { figure: 'wait' },
        'The pipeline-only path is faster, which surprises nobody. What matters more for planning is that it is steadier. Its bad case is three hours. With a person in the path, the bad case is more than thirteen.',
        'The delay sits in the wait. Half of those merges came within 22 minutes of the work being ready, but one in twenty took over seven hours. Somebody was asleep, in a meeting, or not yet convinced.',
        'During those seven weeks we moved from letting the pipeline merge most of its own work to having a person merge nearly all of it. That is a large part of why the forecast stumbled at the end. It is not the whole story: the build step also got slower in the last ten days, and the two groups were not a controlled experiment.',
      ]],
      ['takeaways', 'What I take from this', [
        '<strong>You need less history than you think.</strong> A week of finished tickets gave an honest forecast. Two weeks gave a steady one. The condition is that the system records the tickets, so that nobody has to remember them.',
        '<strong>Ask any forecast for its track record.</strong> Of the last hundred times it said 80%, how many came in? Ours scored 80 over the seven weeks. The published figure for professionals who say they are 90% sure is 60 to 70. The two were not measured on the same kind of work. But only one of them can answer the question at all.',
        '<strong>Change is the risk, more than sample size.</strong> A new review rule, a model upgrade or a different approval path starts a new chapter, and the forecast has to notice.',
        '<strong>The manual steps decide how predictable an automated pipeline is.</strong> That is not a case for removing review. It is a case for forecasting the machine\'s time and the people\'s time separately, and for knowing what a human gate costs in predictability as well as in speed.',
        'None of this makes software predictable. It makes the unpredictability measurable, and that is something you can plan around.',
      ]],
      ['limits', 'Limits', [[
        'This is one product, one repository, one team and seven weeks.',
        'Times are wall-clock, nights and weekends included. Time spent waiting in the backlog before work starts is not counted.',
        'The unit is a ticket. A roadmap item is many tickets, plus queues and dependencies, and needs its own forecast.',
        'We counted finished tickets only. Work still open at the end of the period can make the times look better than they were.',
        'The two merge groups are not a controlled experiment. Pipeline-only tickets cluster in the early weeks, and the tickets a person merged had also taken somewhat longer to build.',
      ]]],
      ['method', 'Method, for those who want it', [
        '<em>This is the technical part. Everything above stands without it.</em>',
        '<strong>Terms.</strong> The "promised time" in this article is the P80: the duration the model expects 80% of comparable tickets to finish within. "Typical" is the median. "19 in 20" is the 95th percentile.',
        '<strong>Model.</strong> The logarithm of a ticket\'s duration is treated as normally distributed, with a vague prior updated in closed form by each finished ticket. The forecast is a P50, a P80 and a P95. Recent tickets weigh more, with a 60-day half-life. Margins are corrected against the last 40 scored forecasts. This is the statistical core of the estimator in BeeverForge Enterprise, without its queue simulation and working calendars.',
        '<strong>Sample-size test.</strong> We set aside 130 tickets at random, trained on a random sample of 50, 100 or 400 of the rest, and repeated that 4,000 times per size. Median coverage at P80 was 81%, 82% and 81%. The predicted P80 itself varied, across the middle 90% of samples, from 29% below to 40% above the reference value at 50 tickets, from 22% below to 28% above at 100, and from 12% below to 15% above at 400. With 530 tickets, 400 is the most that still leaves an honest test set. Scoring on 130 tickets adds about 6 points of noise either way.',
        { figure: 'sample' },
        '<strong>Replay.</strong> Each ticket was forecast at its start from the tickets already merged. We scored the 510 tickets after the first 20. Taking the 130 tickets after each milestone, coverage was 82% after ticket 50, 88% after ticket 100 and 73% after ticket 400. The forecast\'s midpoint ran optimistic: only 39% of tickets beat the P50, where 50% is the target.',
        '<strong>Start of work.</strong> We used the commit on the main branch that the ticket\'s branch was cut from. On the 37 tickets that also carry an explicit pick-up event, the two differ by a median of four minutes.',
        '<strong>Merge groups.</strong> "Pipeline alone" means merged within ten seconds of the pull request opening, with no human commit, comment or push. A forecast frozen after the first three quarters of each group, and scored on the last quarter, covered 90% of the later pipeline-only tickets and 63% of the later tickets a person merged. Neither group is large enough to test at 400. At 50 and 100 tickets the forecast was equally steady, in relative terms, on both paths.',
      ]],
    ],
  },
  pt: {
    title: 'Quando fica pronto?',
    subtitle: 'O que 530 tickets nos ensinaram sobre entregas previsíveis',
    deck: 'As datas de entrega de software sempre dependeram do julgamento de alguém. Testamos se uma previsão feita a partir do histórico registrado de entregas consegue fazer melhor. Para isso, usamos sete semanas do nosso próprio trabalho.',
    topic: 'Previsão de entrega',
    scope: '12 out. – 29 nov. 2026 · Um produto, um repositório',
    stats: [['530', 'tickets entregues em sete semanas'], ['8 em cada 10', 'terminaram dentro do prazo prometido pela previsão'], ['1 semana', 'de histórico até a previsão merecer confiança']],
    sourceNote: 'Fonte do número de 60% a 70%.',
    charts: {
      change: ['A previsão cumpriu a promessa depois que o processo mudou?', 'Parcela dos 130 tickets seguintes que terminaram dentro do prazo prometido.', 'Parou de aprender', 'Continuou aprendendo', 'Meta'],
      wait: ['Tempo de entrega, por quem fez o merge', 'Os dois grupos na mesma escala, de 0 a 14 horas.', 'Só o pipeline', 'Merge feito por uma pessoa', 'Ticket típico', '19 em cada 20 prontos em até'],
      sample: ['Quanto o P80 varia com a quantidade de histórico?', '90% centrais do P80 previsto em torno do valor de referência no teste de reamostragem. A linha de zero e a escala são as mesmas para todas as linhas.', 'tickets'],
    },
    sections: [
      ['short-version', 'Em resumo', [[
        'As datas de entrega de software ainda vêm do julgamento de especialistas. Pesquisas mostram que profissionais que se dizem 90% seguros acertam de 60% a 70% das vezes.',
        'Um pipeline automatizado registra cada etapa do trabalho. Assim, a previsão pode vir do histórico medido. Testamos isso com 530 tickets que o nosso pipeline entregou em sete semanas.',
        'A previsão cumpriu a palavra. Quando ela dizia "80% de certeza", 8 em cada 10 tickets chegaram no prazo.',
        'Ela foi útil cedo. Com cerca de uma semana de histórico, já dava para confiar nela. Com duas semanas, estava estável o bastante para planejar.',
        'Ela precisa continuar aprendendo. Quando o nosso processo mudou, uma previsão que tinha parado de aprender cumpriu a promessa em 58% dos tickets. Uma que continuou aprendendo cumpriu em 73%.',
        'A etapa humana define o limite. O trabalho que o pipeline integrou sozinho quase sempre ficou pronto em até 3 horas. Quando o trabalho esperava por uma pessoa, esse número passou de 13 horas.',
      ]]],
      ['question', 'A pergunta de toda revisão de roadmap', [
        'Toda revisão de roadmap de que participei chega ao mesmo momento. Alguém pergunta quando fica pronto. Um engenheiro dá uma data. Cada pessoa na sala acrescenta, em silêncio, a sua própria margem.',
        'Trabalhamos assim há quase sessenta anos. Em 1968, uma conferência da OTAN já discutia cronogramas de software estourados, e a expressão "crise do software" vem desse encontro. Desde então, o setor tentou fórmulas que convertem o tamanho de um sistema em pessoas-mês. Depois vieram rituais de equipe, como planning poker e story points. E, por fim, a ideia de simplesmente não estimar.',
        'Nada disso eliminou o chute. Levantamentos indicam que de 60% a 80% dos projetos de software estouram o previsto, em média em 30% a 40%. E avaliamos mal a nossa própria incerteza. Quando líderes de projeto dão um intervalo com 90% de certeza, o esforço real cai dentro dele só de 60% a 70% das vezes.',
        'Essa segunda constatação é a que sai cara. Uma data atrasada é um problema. Uma data em que ninguém sabe o quanto confiar é um problema maior, porque todo plano construído sobre ela carrega uma margem que ninguém mediu.',
      ]],
      ['record', 'O que muda quando o trabalho deixa registro', [
        'No nosso pipeline, quem faz o trabalho são agentes de código. Um ticket é assumido, implementado, verificado por testes automatizados e por revisão, e integrado ao produto com um merge. Ninguém estima nada.',
        'Mas cada etapa deixa registrados a data e a hora. Cada ticket concluído vira um fato sobre quanto tempo os tickets levam aqui.',
        'Então a previsão muda de forma. Deixamos de dizer "vai ficar pronto na quinta". Passamos a dizer "oito em cada dez tickets como este ficam prontos em até três horas". Vou chamar isso de prazo prometido.',
        'Depois, conferimos o placar, algo que a estimativa humana quase nunca faz. Cada previsão é comparada com o que aconteceu. Se menos de oito em cada dez tickets terminam dentro do prazo prometido, a previsão amplia as suas margens.',
      ]],
      ['tested', 'O que testamos', [
        'Pegamos todos os tickets que o nosso pipeline entregou no nosso produto principal entre 12 de outubro e 29 de novembro de 2026. São 530 tickets em sete semanas. Para cada um, medimos o tempo do início do trabalho até o merge.',
        'O ticket típico levou 76 minutos. Oito em cada dez ficaram prontos em até 3 h 20 min. Um em cada vinte levou mais de 11 horas.',
        'Ou seja, mesmo com máquinas fazendo o trabalho, alguns tickets levam muito mais tempo que o típico. Uma média esconde isso. Um intervalo, não.',
        'Fizemos três perguntas. Quanto histórico a previsão precisa ter antes de merecer confiança? Ela se sustenta quando o processo muda? E faz diferença ter uma pessoa no circuito?',
      ]],
      ['history', 'Uma semana de histórico basta para começar', [
        'Montamos a previsão com 50, 100 e 400 tickets concluídos. Em cada caso, avaliamos o resultado com tickets que ela nunca tinha visto. Nos três casos, cerca de 8 em cada 10 tickets novos terminaram dentro do prazo prometido. A previsão foi honesta desde o início.',
        'O que mais histórico traz é uma previsão mais estável. Com 50 tickets, o prazo prometido podia sair cerca de um terço curto ou longo demais, dependendo de quais 50 tickets tínhamos visto. Com 100, cerca de um quarto. Com 400, cerca de um oitavo.',
        'O nosso pipeline fechava cerca de onze tickets por dia. Assim, em uma semana já tinha histórico suficiente para parar de chutar. Em duas, tinha o bastante para planejar.',
      ]],
      ['learning', 'A previsão precisa continuar aprendendo', [
        'Em seguida, reproduzimos as sete semanas em ordem. Cada ticket foi previsto apenas com base nos tickets concluídos antes dele. No período todo, 80% dos tickets terminaram dentro do prazo prometido. Exatamente na meta.',
        'Mas, nos últimos dez dias, o nosso processo mudou e os tickets ficaram mais lentos. O tempo típico mais que dobrou. Duas previsões reagiram de formas muito diferentes.',
        [
          'Uma previsão que parou de aprender no ticket 400 cumpriu a promessa em apenas 58% dos tickets seguintes.',
          'Uma previsão que continuou aprendendo, e ampliou as suas margens quando começou a errar, cumpriu em 73%.',
        ],
        { figure: 'change' },
        'A lição é incômoda. Quatrocentos tickets do processo antigo dizem pouco sobre o novo. Mais histórico não protege você da mudança.',
      ]],
      ['human-step', 'A etapa humana define o limite', [
        'O que tinha mudado? Principalmente, quem fazia o merge.',
        'Alguns tickets foram integrados pelo próprio pipeline, segundos depois de passar nas verificações. Os demais esperaram por uma pessoa. Comparamos os dois grupos.',
        { figure: 'wait' },
        'O caminho só pelo pipeline é mais rápido, o que não surpreende ninguém. Para o planejamento, importa mais que ele é mais estável. O pior caso dele é de três horas. Com uma pessoa no caminho, o pior caso passa de treze.',
        'O atraso está na espera. Metade desses merges aconteceu até 22 minutos depois de o trabalho ficar pronto, mas um em cada vinte levou mais de sete horas. Alguém estava dormindo, em reunião ou ainda não estava convencido.',
        'Nessas sete semanas, deixamos de permitir que o pipeline integrasse a maior parte do próprio trabalho e passamos a ter uma pessoa fazendo o merge de quase tudo. Isso explica boa parte do tropeço da previsão no fim. Mas não é a história toda: a etapa de build também ficou mais lenta nos últimos dez dias, e os dois grupos não formaram um experimento controlado.',
      ]],
      ['takeaways', 'O que eu tiro disso', [
        '<strong>Você precisa de menos histórico do que imagina.</strong> Uma semana de tickets concluídos deu uma previsão honesta. Duas semanas deram uma previsão estável. A condição é que o sistema registre os tickets, para que ninguém precise se lembrar deles.',
        '<strong>Peça a qualquer previsão o seu histórico de acertos.</strong> Das últimas cem vezes em que ela disse 80%, quantas se confirmaram? A nossa marcou 80 nas sete semanas. O número publicado para profissionais que se dizem 90% seguros é de 60 a 70. Os dois não foram medidos no mesmo tipo de trabalho. Mas só um deles consegue sequer responder à pergunta.',
        '<strong>O risco está mais na mudança do que no tamanho da amostra.</strong> Uma nova regra de revisão, a atualização de um modelo ou outro fluxo de aprovação abre um novo capítulo, e a previsão precisa perceber isso.',
        '<strong>As etapas manuais decidem o quanto um pipeline automatizado é previsível.</strong> Isso não é um argumento para eliminar a revisão. É um argumento para prever separadamente o tempo da máquina e o tempo das pessoas, e para saber quanto uma aprovação humana custa em previsibilidade, além de velocidade.',
        'Nada disso torna o software previsível. Torna a imprevisibilidade mensurável, e isso é algo que dá para levar em conta no planejamento.',
      ]],
      ['limits', 'Limites', [[
        'Trata-se de um produto, um repositório, uma equipe e sete semanas.',
        'Os tempos são corridos, incluindo noites e fins de semana. O tempo de espera no backlog antes do início do trabalho não entra na conta.',
        'A unidade é o ticket. Um item de roadmap reúne muitos tickets, além de filas e dependências, e precisa de uma previsão própria.',
        'Contamos só tickets concluídos. Trabalhos ainda abertos no fim do período podem fazer os tempos parecerem melhores do que foram.',
        'Os dois grupos de merge não são um experimento controlado. Os tickets só do pipeline se concentram nas primeiras semanas, e os tickets integrados por uma pessoa também tinham levado um pouco mais de tempo para ser implementados.',
      ]]],
      ['method', 'Método, para quem quiser', [
        '<em>Esta é a parte técnica. Tudo o que vem antes se sustenta sem ela.</em>',
        '<strong>Termos.</strong> O "prazo prometido" deste artigo é o P80: a duração dentro da qual o modelo espera que 80% dos tickets comparáveis terminem. "Típico" é a mediana. "19 em cada 20" é o percentil 95.',
        '<strong>Modelo.</strong> O logaritmo da duração de um ticket é tratado como normalmente distribuído, com uma priori vaga atualizada em forma fechada a cada ticket concluído. A previsão é um P50, um P80 e um P95. Tickets recentes pesam mais, com meia-vida de 60 dias. As margens são corrigidas com base nas últimas 40 previsões avaliadas. Este é o núcleo estatístico do estimador da BeeverForge Enterprise, sem a simulação de filas e os calendários de trabalho.',
        '<strong>Teste de tamanho de amostra.</strong> Separamos 130 tickets ao acaso, treinamos com uma amostra aleatória de 50, 100 ou 400 dos demais e repetimos isso 4.000 vezes para cada tamanho. A cobertura mediana no P80 foi de 81%, 82% e 81%. O próprio P80 previsto variou, nos 90% centrais das amostras, de 29% abaixo a 40% acima do valor de referência com 50 tickets, de 22% abaixo a 28% acima com 100 e de 12% abaixo a 15% acima com 400. Com 530 tickets, 400 é o máximo que ainda deixa um conjunto de teste honesto. Avaliar com 130 tickets acrescenta cerca de 6 pontos de ruído, para mais ou para menos.',
        { figure: 'sample' },
        '<strong>Simulação cronológica.</strong> Cada ticket foi previsto no início do trabalho, com base nos tickets que já tinham chegado ao merge. Avaliamos os 510 tickets após os 20 primeiros. Considerando os 130 tickets seguintes a cada marco, a cobertura foi de 82% depois do ticket 50, 88% depois do ticket 100 e 73% depois do ticket 400. O ponto central da previsão saiu otimista: só 39% dos tickets terminaram antes do P50, quando a meta é 50%.',
        '<strong>Início do trabalho.</strong> Usamos o commit da branch principal a partir do qual a branch do ticket foi criada. Nos 37 tickets que também têm um registro explícito de início, as duas medidas diferem em uma mediana de quatro minutos.',
        '<strong>Grupos de merge.</strong> "Só o pipeline" significa merge em até dez segundos após a abertura do pull request, sem commit, comentário ou push humano. Uma previsão congelada após os três primeiros quartos de cada grupo, e avaliada no último quarto, cobriu 90% dos tickets posteriores só do pipeline e 63% dos tickets posteriores integrados por uma pessoa. Nenhum dos grupos é grande o bastante para testar com 400. Com 50 e 100 tickets, a previsão foi igualmente estável, em termos relativos, nos dois caminhos.',
      ]],
    ],
  },
  es: {
    title: '¿Cuándo estará listo?',
    subtitle: 'Lo que 530 tickets nos enseñaron sobre una entrega predecible',
    deck: 'Las fechas de entrega de software siempre han dependido del criterio de alguien. Probamos si un pronóstico basado en el historial registrado de entregas puede hacerlo mejor. Para ello, usamos siete semanas de nuestro propio trabajo.',
    topic: 'Pronóstico de entrega',
    scope: '12 oct. – 29 nov. 2026 · Un producto, un repositorio',
    stats: [['530', 'tickets entregados en siete semanas'], ['8 de cada 10', 'terminaron dentro del plazo que prometió el pronóstico'], ['1 semana', 'de historial antes de poder confiar en el pronóstico']],
    sourceNote: 'Fuente de la cifra del 60% al 70%.',
    charts: {
      change: ['¿Cumplió el pronóstico su promesa después del cambio de proceso?', 'Porcentaje de los siguientes 130 tickets que terminaron dentro del plazo prometido.', 'Dejó de aprender', 'Siguió aprendiendo', 'Objetivo'],
      wait: ['Tiempo de entrega, según quién hizo el merge', 'Los dos grupos en la misma escala, de 0 a 14 horas.', 'Solo el pipeline', 'Merge hecho por una persona', 'Ticket típico', '19 de cada 20 listos en'],
      sample: ['¿Cuánto varía el P80 según la cantidad de historial?', '90% central del P80 pronosticado en torno al valor de referencia en la prueba de remuestreo. Todas las filas usan la misma línea de cero y escala.', 'tickets'],
    },
    sections: [
      ['short-version', 'En pocas palabras', [[
        'Las fechas de entrega de software todavía salen del criterio de expertos. Las investigaciones muestran que los profesionales que dicen estar seguros al 90% aciertan entre el 60% y el 70% de las veces.',
        'Un pipeline automatizado registra cada paso del trabajo, así que el pronóstico puede salir del historial medido. Lo probamos con 530 tickets que nuestro pipeline entregó en siete semanas.',
        'El pronóstico cumplió su palabra. Cuando decía "80% de seguridad", 8 de cada 10 tickets llegaron a tiempo.',
        'Fue útil pronto. Con cerca de una semana de historial ya se podía confiar en él. Con dos semanas, era lo bastante estable para planificar.',
        'Tiene que seguir aprendiendo. Cuando nuestro proceso cambió, un pronóstico que había dejado de aprender cumplió su promesa en el 58% de los tickets. Uno que siguió aprendiendo la cumplió en el 73%.',
        'El paso humano marca el límite. El trabajo que el pipeline integró por su cuenta casi siempre estuvo listo en un máximo de 3 horas. Cuando el trabajo esperaba a una persona, esa cifra superó las 13 horas.',
      ]]],
      ['question', 'La pregunta de toda revisión del roadmap', [
        'Todas las revisiones del roadmap en las que he estado llegan al mismo momento. Alguien pregunta cuándo estará listo. Un ingeniero da una fecha. Todos en la sala añaden, en silencio, su propio margen.',
        'Llevamos casi sesenta años trabajando así. En 1968, una conferencia de la OTAN ya discutía calendarios de software incumplidos, y la expresión "crisis del software" viene de esa reunión. Desde entonces, el sector ha probado fórmulas que convierten el tamaño de un sistema en personas-mes. Luego llegaron rituales de equipo, como el planning poker y los story points. Y después, la idea de no estimar en absoluto.',
        'Nada de eso eliminó la conjetura. Las encuestas indican que entre el 60% y el 80% de los proyectos de software se exceden, en promedio entre un 30% y un 40%. Y juzgamos mal nuestra propia incertidumbre. Cuando los líderes de proyecto dan un rango del que están seguros al 90%, el esfuerzo real cae dentro de él solo entre el 60% y el 70% de las veces.',
        'Ese segundo hallazgo es el que sale caro. Una fecha tardía es un problema. Una fecha en la que nadie sabe cuánto confiar es un problema mayor, porque todo plan construido sobre ella arrastra un margen que nadie ha medido.',
      ]],
      ['record', 'Qué cambia cuando el trabajo deja un registro', [
        'En nuestro pipeline, el trabajo lo hacen agentes de código. Un ticket se asigna, se implementa, pasa por pruebas automatizadas y revisión, y se integra al producto con un merge. Nadie estima nada.',
        'Pero cada paso deja registradas la fecha y la hora. Cada ticket terminado se convierte en un dato sobre cuánto tardan los tickets aquí.',
        'Así, el pronóstico cambia de forma. Dejamos de decir "estará listo el jueves". Decimos "ocho de cada diez tickets como este están listos en un máximo de tres horas". A eso lo llamaré plazo prometido.',
        'Luego llevamos la cuenta, algo que la estimación humana casi nunca hace. Cada pronóstico se compara con lo que ocurrió. Si menos de ocho de cada diez tickets terminan dentro del plazo prometido, el pronóstico amplía sus márgenes.',
      ]],
      ['tested', 'Qué probamos', [
        'Tomamos todos los tickets que nuestro pipeline entregó en nuestro producto principal entre el 12 de octubre y el 29 de noviembre de 2026. Son 530 tickets en siete semanas. Para cada uno medimos el tiempo desde el inicio del trabajo hasta el merge.',
        'El ticket típico tardó 76 minutos. Ocho de cada diez estuvieron listos en un máximo de 3 h 20 min. Uno de cada veinte tardó más de 11 horas.',
        'Así que, incluso con máquinas haciendo el trabajo, algunos tickets tardan mucho más que el típico. Un promedio lo oculta. Un rango, no.',
        'Nos hicimos tres preguntas. ¿Cuánto historial necesita el pronóstico antes de poder confiar en él? ¿Se sostiene cuando cambia el proceso? ¿Y importa que haya una persona en el circuito?',
      ]],
      ['history', 'Una semana de historial basta para empezar', [
        'Construimos el pronóstico con 50, 100 y 400 tickets terminados. En cada caso, lo evaluamos con tickets que nunca había visto. En los tres casos, unos 8 de cada 10 tickets nuevos terminaron dentro del plazo prometido. El pronóstico fue honesto desde el principio.',
        'Lo que aporta más historial es un pronóstico más estable. Con 50 tickets, el plazo prometido podía quedarse corto o largo en cerca de un tercio, según qué 50 tickets hubiéramos visto. Con 100, en cerca de un cuarto. Con 400, en cerca de un octavo.',
        'Nuestro pipeline cerraba unos once tickets al día. Así que en una semana ya tenía historial suficiente para dejar de adivinar. En dos, tenía lo bastante para planificar.',
      ]],
      ['learning', 'Un pronóstico tiene que seguir aprendiendo', [
        'Después reprodujimos las siete semanas en orden. Cada ticket se pronosticó solo con los tickets terminados antes que él. En todo el periodo, el 80% de los tickets terminó dentro de su plazo prometido. Justo en el objetivo.',
        'Pero en los últimos diez días nuestro proceso cambió y los tickets se volvieron más lentos. El tiempo típico se duplicó con creces. Dos pronósticos reaccionaron de forma muy distinta.',
        [
          'Un pronóstico que dejó de aprender en el ticket 400 cumplió su promesa solo en el 58% de los tickets siguientes.',
          'Un pronóstico que siguió aprendiendo, y amplió sus márgenes cuando empezó a fallar, la cumplió en el 73%.',
        ],
        { figure: 'change' },
        'La lección es incómoda. Cuatrocientos tickets del proceso anterior dicen poco del nuevo. Más historial no te protege del cambio.',
      ]],
      ['human-step', 'El paso humano marca el límite', [
        '¿Qué había cambiado? Sobre todo, quién hacía el merge.',
        'Algunos tickets los integró el propio pipeline, segundos después de pasar sus verificaciones. El resto esperó a una persona. Comparamos los dos grupos.',
        { figure: 'wait' },
        'El camino solo con el pipeline es más rápido, lo que no sorprende a nadie. Para planificar, importa más que es más estable. Su peor caso es de tres horas. Con una persona en el camino, el peor caso supera las trece.',
        'El retraso está en la espera. La mitad de esos merges llegó en los 22 minutos siguientes a que el trabajo estuviera listo, pero uno de cada veinte tardó más de siete horas. Alguien estaba durmiendo, en una reunión o todavía no estaba convencido.',
        'Durante esas siete semanas dejamos de permitir que el pipeline integrara la mayor parte de su propio trabajo y pasamos a que una persona hiciera el merge de casi todo. Eso explica buena parte del tropiezo del pronóstico al final. Pero no es toda la historia: la etapa de build también se volvió más lenta en los últimos diez días, y los dos grupos no fueron un experimento controlado.',
      ]],
      ['takeaways', 'Lo que saco de esto', [
        '<strong>Necesitas menos historial del que crees.</strong> Una semana de tickets terminados dio un pronóstico honesto. Dos semanas dieron uno estable. La condición es que el sistema registre los tickets, para que nadie tenga que recordarlos.',
        '<strong>Pide a cualquier pronóstico su historial de aciertos.</strong> De las últimas cien veces que dijo 80%, ¿cuántas se cumplieron? El nuestro marcó 80 en las siete semanas. La cifra publicada para profesionales que dicen estar seguros al 90% es de 60 a 70. Las dos no se midieron sobre el mismo tipo de trabajo. Pero solo una de ellas puede siquiera responder a la pregunta.',
        '<strong>El riesgo está más en el cambio que en el tamaño de la muestra.</strong> Una nueva regla de revisión, la actualización de un modelo o un flujo de aprobación distinto abre un nuevo capítulo, y el pronóstico tiene que notarlo.',
        '<strong>Los pasos manuales deciden cuán predecible es un pipeline automatizado.</strong> No es un argumento para eliminar la revisión. Es un argumento para pronosticar por separado el tiempo de la máquina y el de las personas, y para saber cuánto cuesta una aprobación humana en previsibilidad, además de en velocidad.',
        'Nada de esto hace que el software sea predecible. Hace que la imprevisibilidad se pueda medir, y eso es algo con lo que se puede planificar.',
      ]],
      ['limits', 'Límites', [[
        'Es un producto, un repositorio, un equipo y siete semanas.',
        'Los tiempos son de reloj, con noches y fines de semana incluidos. No se cuenta el tiempo de espera en el backlog antes de que empiece el trabajo.',
        'La unidad es el ticket. Un elemento del roadmap son muchos tickets, más colas y dependencias, y necesita su propio pronóstico.',
        'Solo contamos tickets terminados. El trabajo que seguía abierto al final del periodo puede hacer que los tiempos parezcan mejores de lo que fueron.',
        'Los dos grupos de merge no son un experimento controlado. Los tickets solo del pipeline se concentran en las primeras semanas, y los que integró una persona también habían tardado algo más en construirse.',
      ]]],
      ['method', 'Método, para quien lo quiera', [
        '<em>Esta es la parte técnica. Todo lo anterior se sostiene sin ella.</em>',
        '<strong>Términos.</strong> El "plazo prometido" de este artículo es el P80: la duración dentro de la cual el modelo espera que termine el 80% de los tickets comparables. "Típico" es la mediana. "19 de cada 20" es el percentil 95.',
        '<strong>Modelo.</strong> El logaritmo de la duración de un ticket se trata como normalmente distribuido, con una prior vaga que se actualiza en forma cerrada con cada ticket terminado. El pronóstico es un P50, un P80 y un P95. Los tickets recientes pesan más, con una vida media de 60 días. Los márgenes se corrigen con los últimos 40 pronósticos evaluados. Es el núcleo estadístico del estimador de BeeverForge Enterprise, sin su simulación de colas ni sus calendarios laborales.',
        '<strong>Prueba de tamaño de muestra.</strong> Apartamos 130 tickets al azar, entrenamos con una muestra aleatoria de 50, 100 o 400 del resto y lo repetimos 4.000 veces por tamaño. La cobertura mediana en el P80 fue del 81%, el 82% y el 81%. El propio P80 pronosticado varió, en el 90% central de las muestras, de un 29% por debajo a un 40% por encima del valor de referencia con 50 tickets, de un 22% por debajo a un 28% por encima con 100, y de un 12% por debajo a un 15% por encima con 400. Con 530 tickets, 400 es el máximo que todavía deja un conjunto de prueba honesto. Evaluar con 130 tickets añade unos 6 puntos de ruido, hacia arriba o hacia abajo.',
        { figure: 'sample' },
        '<strong>Simulación cronológica.</strong> Cada ticket se pronosticó al inicio del trabajo con los tickets ya integrados. Evaluamos los 510 tickets posteriores a los 20 primeros. Tomando los 130 tickets siguientes a cada hito, la cobertura fue del 82% después del ticket 50, del 88% después del ticket 100 y del 73% después del ticket 400. El punto medio del pronóstico resultó optimista: solo el 39% de los tickets terminó antes del P50, cuando el objetivo es el 50%.',
        '<strong>Inicio del trabajo.</strong> Usamos el commit de la rama principal a partir del cual se creó la rama del ticket. En los 37 tickets que también tienen un registro explícito de inicio, las dos medidas difieren en una mediana de cuatro minutos.',
        '<strong>Grupos de merge.</strong> "Solo el pipeline" significa un merge en menos de diez segundos desde la apertura del pull request, sin commit, comentario ni push humano. Un pronóstico congelado tras los tres primeros cuartos de cada grupo, y evaluado en el último cuarto, cubrió el 90% de los tickets posteriores solo del pipeline y el 63% de los posteriores integrados por una persona. Ningún grupo es lo bastante grande para probar con 400. Con 50 y 100 tickets, el pronóstico fue igual de estable, en términos relativos, en ambos caminos.',
      ]],
    ],
  },
};

const coverAlt = {
  en: 'An editorial illustration of a brass timing mechanism',
  pt: 'Ilustração editorial de um mecanismo de medição de tempo em latão',
  es: 'Ilustración editorial de un mecanismo de medición del tiempo en latón',
};

function localizedArticle(lang, edition) {
  const figures = charts(edition.charts);
  const title = [edition.title, edition.subtitle].join(' ');
  return {
    title,
    seoTitle: title,
    summary: edition.deck,
    lead: edition.deck,
    category: edition.topic,
    coverAlt: coverAlt[lang],
    coverScope: edition.scope,
    facts: edition.stats.map(([value, label]) => [label, value]),
    sourceNotes: references.map((_, i) => i === references.length - 1 ? edition.sourceNote : ''),
    sections: edition.sections.map(([id, heading, blocks]) => ({
      id: lang + '-' + id,
      heading,
      paragraphs: blocks.map((b) => b.figure ? { figure: figures[b.figure] } : b),
    })),
  };
}

export const deliveryForecast = {
  slug: 'ticket-delivery-forecast',
  date: '2026-11-30',
  author: 'Hermes Alves',
  authorUrl: 'https://www.linkedin.com/in/hermesfelipe/',
  artwork: '/assets/forecast-cover.jpg',
  artworkWidth: 1480,
  artworkHeight: 646,
  sources: references,
  ...Object.fromEntries(Object.entries(content).map(([lang, edition]) => [lang, localizedArticle(lang, edition)])),
};
