const references = [
  ['D. Bakardzhiev, #NoEstimates Project Planning Using Monte Carlo Simulation (2014)', 'https://www.infoq.com/articles/noestimates-monte-carlo/'],
  ['M. Jørgensen, K. H. Teigen and K. Moløkken, Better Sure than Safe? (2004)', 'https://web-backend.simula.no/sites/default/files/publications/SE.4.Joergensen.2004.a.pdf'],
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
function charts(t) {
  const [[a,an,at],[b,bn,frozen,updated,target],[c,cn,auto,human,med,p95]] = t.charts;
  const sample = [[50,-29,40],[100,-22,28],[400,-12,15]];
  const groups = [[auto,196,49,180,'49 min','3 h'],[human,334,108,805,'1 h 48 min','13 h 25 min']];
  return {
    sample: `<figure class="forecast-chart"><figcaption>${escape(a)}</figcaption><ul>${sample.map(([n,low,high]) => item(`${at} · ${n}`, `−${-low}% / +${high}%`, track(50+low,50+high,50))).join('')}</ul>${axis(['−50%','0%','+50%'])}<small>${escape(an)}</small></figure>`,
    change: `<figure class="forecast-chart"><figcaption>${escape(b)}</figcaption><ul>${item(frozen,'58%',track(0,58,80,'#a3c1ce'))}${item(updated,'73%',track(0,73,80))}</ul>${axis(['0%','50%','100%'])}<span class="chart-key"><i aria-hidden="true"></i>${escape(target)} · 80%</span><small>${escape(bn)}</small></figure>`,
    'approval-wait': `<figure class="forecast-chart"><figcaption>${escape(c)}</figcaption>${groups.map(([name,n,m,p,ml,pl]) => `<div class="chart-group"><h3>${escape(name)} <span class="chart-sample">(n = ${n})</span></h3><ul>${item(med,ml,track(0,m/8.4,null,'#a3c1ce'))}${item(p95,pl,track(0,p/8.4,null))}</ul></div>`).join('')}${axis(['0 h','7 h','14 h'])}<small>${escape(cn)}</small></figure>`
  };
}
const content = {
  "en": {
    "title": "How predictable is ticket delivery?",
    "subtitle": "What we learned from 530 tickets",
    "deck": "We used BeeverForge’s own delivery history to forecast time from work starting to merge. Then our process changed, and we saw how quickly a forecast can fall out of date.",
    "topic": "Delivery forecasting",
    "scope": "12 Oct – 29 Nov 2026 · One product, one repository",
    "stats": [
      "merged tickets",
      "median time to merge",
      "80% merged within"
    ],
    "sections": [
      [
        "What we measured",
        [
          "Every roadmap review seems to reach the same moment. Someone asks when it will be done. An engineer names a date. Everybody in the room quietly adds a margin of their own.",
          "When coding agents work through BeeverForge, the pipeline records the stages from implementation through checks and merge. That gives us a history we can forecast from. We looked at 530 tickets merged into our main product over seven weeks. The clock starts when work starts and stops at merge. Nights and weekends count. Time in the backlog and time after merge are outside the measurement.",
          "A P80 is a deadline we expect roughly eight in ten comparable tickets to meet. We score it by checking how many actually finish within it. Across all 530 tickets, the median was 76 minutes and the observed P80 was 3 h 20 min."
        ]
      ],
      [
        "Fifty tickets gave us a starting point",
        [
          "In repeated random splits, forecasts trained on 50, 100 and 400 tickets covered 81%, 82% and 81% of held-out tickets at P80. The coverage was similar. The forecasted deadline itself became more stable as the sample grew.",
          "With 50 tickets, the middle 90% of forecasted deadlines ranged from 29% below to 40% above the reference value. At 100 tickets that narrowed to −22%/+28%, and at 400 to −12%/+15%. Fifty tickets gave us a starting point in this pipeline. The deadline still moved substantially depending on which tickets we had seen."
        ]
      ],
      [
        "The process changed. So did the forecast.",
        [
          "In the chronological replay, each ticket was forecast at its start using only tickets that had already merged. Across the scored period, 80% finished inside the P80 deadline.",
          "In the last ten days the median duration more than doubled. A forecast frozen at ticket 400 covered just 58% of the following tickets. A forecast that kept updating and adjusting its margins reached 73% on the same tickets. That recovered 15 percentage points and still fell seven points short of the 80% target."
        ]
      ],
      [
        "Approval wait belongs in the forecast",
        [
          "Tickets merged automatically had a median of 49 minutes, and 95% merged within 3 hours. Tickets merged by a person had a median of 1 h 48 min, and 95% merged within 13 h 25 min. For the latter group, half of the merges happened within 22 minutes of PR opening, and one in twenty took over seven hours after the PR opened.",
          "Automatic merges were more common early in the study. Later, a person merged nearly all tickets, and the build stage also became slower. These are two observed delivery paths with different mixes of work and timing. The figures describe the paths and do not isolate the effect of human approval.",
          "When a team requires approval, it can track the wait for approval alongside the time spent building and checking. That makes the forecast reflect how the team actually works."
        ]
      ],
      [
        "What we would use this for",
        [
          "We would use the P80 to plan around a ticket that has started and look at recent coverage before relying on it. A change in review policy, tooling or how tickets are routed can change the time distribution even with hundreds of tickets in the history.",
          "This is one team, one repository and seven weeks. We sampled merged tickets, so work still open at the end can make the durations look more optimistic. The P50 was optimistic too: only 39% met it in the replay. A roadmap item adds queues, dependencies and multiple tickets, all of which require their own forecast."
        ]
      ],
      [
        "Method and references",
        [
          "The estimator models log durations and updates as tickets merge. It returns P50, P80 and P95, with a 60-day recency half-life and margin corrections based on the last 40 scored forecasts. This is the statistical core used in BeeverForge Enterprise, without its queue simulation or work calendars.",
          "The sample-size test held out 130 tickets and repeated random training and test splits 4,000 times per size. The coverage values are medians and the ranges describe variation in the predicted P80 across splits. The chronological replay scored 510 tickets after the first 20. The start timestamp was approximated by the main-branch commit that the ticket branch was cut from. In the 37 tickets with an explicit pick-up event, the median difference was four minutes.",
          "An automatic merge was inferred when the PR merged within ten seconds of opening and had no human commit, comment or push."
        ]
      ]
    ],
    "charts": [
      [
        "How much does the P80 deadline vary?",
        "Middle 90% of modeled deadlines around the reference value in the resampling experiment. The same zero line and scale apply to all rows.",
        "Training tickets"
      ],
      [
        "Coverage after the process changed",
        "Share of the next 130 tickets that finished within their predicted P80 deadline.",
        "Frozen forecast",
        "Updating forecast",
        "P80 target"
      ],
      [
        "Time to merge by delivery path",
        "Observed elapsed time in each group. Bars use the same scale, from zero to 14 hours.",
        "Automatic merge",
        "Human merge",
        "Median",
        "95th percentile"
      ]
    ]
  },
  "pt": {
    "title": "Quão previsível é a entrega de um ticket?",
    "subtitle": "O que aprendemos com 530 tickets",
    "deck": "Usamos o histórico da própria BeeverForge para prever o tempo do início do trabalho até o merge. Quando o processo mudou, vimos com que rapidez uma previsão pode ficar desatualizada.",
    "topic": "Previsão de entrega",
    "scope": "12 out. – 29 nov. 2026 · Um produto, um repositório",
    "stats": [
      "tickets com merge",
      "tempo mediano até o merge",
      "80% chegaram ao merge em até"
    ],
    "sections": [
      [
        "O que medimos",
        [
          "Toda reunião de roadmap parece chegar ao mesmo ponto. Alguém pergunta quando fica pronto. Um engenheiro dá uma data. Cada pessoa na sala acrescenta, em silêncio, sua própria margem.",
          "Quando os agentes de código trabalham pela BeeverForge, o pipeline registra as etapas da implementação ao merge, incluindo as verificações. Isso nos dá um histórico para fazer previsões. Analisamos 530 tickets integrados ao nosso produto principal em sete semanas. O relógio começa quando o trabalho começa e para no merge. Noites e fins de semana contam. O tempo no backlog e o tempo depois do merge ficam fora da medição.",
          "P80 é o prazo que esperamos que cerca de oito em cada dez tickets comparáveis cumpram. Para avaliar a previsão, verificamos quantos de fato terminam dentro desse prazo. No conjunto de 530 tickets, a mediana foi de 76 minutos e o P80 observado foi de 3 h 20 min."
        ]
      ],
      [
        "Cinquenta tickets deram um ponto de partida",
        [
          "Em divisões aleatórias repetidas, as previsões treinadas com 50, 100 e 400 tickets acertaram o prazo P80 em 81%, 82% e 81% dos tickets reservados para teste. A cobertura foi parecida. O prazo previsto ficou mais estável à medida que a amostra cresceu.",
          "Com 50 tickets, os 90% centrais dos prazos previstos ficaram entre 29% abaixo e 40% acima do valor de referência. Com 100, a variação baixou para −22%/+28%. Com 400, para −12%/+15%. Cinquenta tickets deram um ponto de partida neste pipeline. O prazo ainda variava bastante conforme o histórico disponível."
        ]
      ],
      [
        "O processo mudou. A previsão também.",
        [
          "Na simulação cronológica, cada ticket foi previsto no início do trabalho, usando somente os tickets que já tinham chegado ao merge. No período avaliado, 80% terminaram dentro do prazo P80.",
          "Nos últimos dez dias, a mediana da duração mais que dobrou. A previsão congelada no ticket 400 cobriu apenas 58% dos tickets seguintes. A previsão que continuou sendo atualizada e ajustando suas margens chegou a 73% nos mesmos tickets. Recuperou 15 pontos percentuais e ainda ficou sete pontos abaixo da meta de 80%."
        ]
      ],
      [
        "A espera por aprovação entra na previsão",
        [
          "Os tickets com merge automático tiveram mediana de 49 minutos, e 95% chegaram ao merge em até 3 horas. Quando uma pessoa fez o merge, a mediana foi de 1 h 48 min e 95% foram integrados em até 13 h 25 min. Nesse segundo grupo, metade dos merges aconteceu até 22 minutos depois da abertura do PR, e um em cada vinte levou mais de sete horas após a abertura.",
          "Os merges automáticos foram mais comuns no início do estudo. Nas últimas semanas, uma pessoa passou a integrar quase todos os tickets, e o build também ficou mais lento. Os grupos refletem períodos e trabalhos diferentes. Os dados descrevem os dois fluxos e não isolam o efeito da aprovação humana.",
          "Quando uma equipe exige aprovação, pode acompanhar o tempo de espera por ela junto do tempo gasto na implementação e nas verificações. Assim, a previsão reflete como a equipe realmente trabalha."
        ]
      ],
      [
        "Como usaríamos essa previsão",
        [
          "Usaríamos o P80 para planejar em torno de um ticket já iniciado e verificaríamos a cobertura recente antes de confiar no prazo. Uma mudança na política de revisão, nas ferramentas ou no encaminhamento dos tickets pode alterar os tempos mesmo com centenas de tickets no histórico.",
          "O estudo cobre uma equipe, um repositório e sete semanas. A amostra inclui tickets com merge. Trabalhos ainda abertos no fim do período podem deixar os tempos mais otimistas. O P50 também foi otimista: só 39% cumpriram esse prazo na simulação. Uma entrega de roadmap envolve filas, dependências e vários tickets, que exigem uma previsão própria."
        ]
      ],
      [
        "Método e referências",
        [
          "O estimador modela o logaritmo das durações e se atualiza a cada merge. Ele gera P50, P80 e P95, com meia-vida de 60 dias na ponderação do histórico e correção de margens baseada nas últimas 40 previsões avaliadas. É o núcleo estatístico da BeeverForge Enterprise, sem a simulação de filas e os calendários de trabalho.",
          "O teste de tamanho de amostra reservou 130 tickets e repetiu 4.000 divisões aleatórias de treino e teste por tamanho. A cobertura informada é a mediana. Os intervalos descrevem a variação do P80 previsto entre as divisões. Na simulação cronológica, avaliamos 510 tickets após os primeiros 20. Aproximamos o início pelo commit da branch principal a partir do qual a branch do ticket foi criada. Nos 37 tickets com registro explícito de início, a diferença mediana foi de quatro minutos.",
          "Classificamos como automático o merge em até dez segundos da abertura do PR, sem commit, comentário ou push humano."
        ]
      ]
    ],
    "charts": [
      [
        "Quanto varia o prazo P80?",
        "90% centrais dos prazos previstos em torno do valor de referência no teste de reamostragem. A linha de zero e a escala são as mesmas para todas as linhas.",
        "Tickets usados no treino"
      ],
      [
        "Cobertura após a mudança no processo",
        "Parcela dos 130 tickets seguintes que terminou no prazo P80 previsto.",
        "Previsão congelada",
        "Previsão atualizada",
        "Meta do P80"
      ],
      [
        "Tempo até o merge por fluxo",
        "Tempo corrido observado em cada grupo. As barras usam a mesma escala, de zero a 14 horas.",
        "Merge automático",
        "Merge humano",
        "Mediana",
        "Percentil 95"
      ]
    ]
  },
  "es": {
    "title": "¿Hasta qué punto es predecible la entrega de un ticket?",
    "subtitle": "Lo que aprendimos con 530 tickets",
    "deck": "Usamos el historial de BeeverForge para pronosticar el tiempo desde el inicio del trabajo hasta el merge. Cuando cambió el proceso, vimos con qué rapidez podía quedar desactualizado el pronóstico.",
    "topic": "Pronóstico de entrega",
    "scope": "12 oct. – 29 nov. 2026 · Un producto, un repositorio",
    "stats": [
      "tickets integrados",
      "mediana hasta el merge",
      "el 80% se integró en"
    ],
    "sections": [
      [
        "Qué medimos",
        [
          "Toda reunión de roadmap parece llegar al mismo punto. Alguien pregunta cuándo estará listo. Un ingeniero da una fecha. Todos en la sala añaden, en silencio, su propio margen.",
          "Cuando los agentes de código trabajan en BeeverForge, el pipeline registra las etapas desde la implementación hasta el merge, incluidas las verificaciones. Ese historial nos permite hacer pronósticos. Analizamos 530 tickets integrados en nuestro producto principal durante siete semanas. El reloj empieza cuando comienza el trabajo y se detiene al hacer el merge. Las noches y los fines de semana cuentan. El tiempo en el backlog y el posterior al merge quedan fuera.",
          "El P80 es el plazo que esperamos que cumplan unos ocho de cada diez tickets comparables. Para evaluar el pronóstico, comprobamos cuántos terminan dentro de ese plazo. En el conjunto de 530 tickets, la mediana fue de 76 minutos y el P80 observado fue de 3 h 20 min."
        ]
      ],
      [
        "Cincuenta tickets nos dieron un punto de partida",
        [
          "En particiones aleatorias repetidas, los pronósticos entrenados con 50, 100 y 400 tickets cubrieron el 81%, el 82% y el 81% de los tickets de prueba en el P80. La cobertura fue similar. El plazo pronosticado se volvió más estable a medida que aumentó la muestra.",
          "Con 50 tickets, el 90% central de los plazos pronosticados se situó entre un 29% por debajo y un 40% por encima del valor de referencia. Con 100, el intervalo se redujo a −22%/+28%. Con 400, a −12%/+15%. Cincuenta tickets nos dieron un punto de partida en este pipeline. El plazo todavía variaba mucho según el historial disponible."
        ]
      ],
      [
        "El proceso cambió. El pronóstico también.",
        [
          "En la simulación cronológica, pronosticamos cada ticket al inicio del trabajo usando solo tickets ya integrados. En el periodo evaluado, el 80% terminó dentro del plazo P80.",
          "En los últimos diez días, la mediana de la duración se duplicó con creces. El pronóstico congelado en el ticket 400 cubrió solo el 58% de los siguientes tickets. El que siguió actualizándose y ajustando sus márgenes alcanzó el 73% en esos mismos tickets. Recuperó 15 puntos porcentuales y aún quedó siete puntos por debajo del objetivo del 80%."
        ]
      ],
      [
        "La espera de aprobación forma parte del pronóstico",
        [
          "Los tickets con merge automático tuvieron una mediana de 49 minutos, y el 95% se integró en un máximo de 3 horas. Cuando una persona hizo el merge, la mediana fue de 1 h 48 min, y el 95% se integró en un máximo de 13 h 25 min. En este segundo grupo, la mitad de los merges ocurrió en los 22 minutos siguientes a la apertura del PR, y uno de cada veinte tardó más de siete horas desde la apertura.",
          "Los merges automáticos fueron más frecuentes al principio del estudio. Al final, una persona se encargaba de integrar casi todos los tickets, y la etapa de build también se había ralentizado. Los grupos reflejan periodos y trabajos diferentes. Las cifras describen ambos flujos y no aíslan el efecto de la aprobación humana.",
          "Cuando un equipo exige aprobación, puede medir la espera junto con el tiempo de implementación y de verificación. Así, el pronóstico refleja cómo trabaja el equipo en la práctica."
        ]
      ],
      [
        "Cómo usaríamos el pronóstico",
        [
          "Usaríamos el P80 para planificar en torno a un ticket ya iniciado y revisaríamos la cobertura reciente antes de confiar en el plazo. Un cambio en la política de revisión, las herramientas o la asignación de tickets puede alterar los tiempos incluso con cientos de tickets en el historial.",
          "El estudio abarca un equipo, un repositorio y siete semanas. La muestra incluye tickets integrados. Los que seguían abiertos al final pueden hacer que los tiempos parezcan más optimistas. El P50 también fue optimista: solo el 39% cumplió ese plazo en la simulación. Una entrega del roadmap implica colas, dependencias y varios tickets, que requieren su propio pronóstico."
        ]
      ],
      [
        "Método y referencias",
        [
          "El estimador modela el logaritmo de las duraciones y se actualiza con cada merge. Genera P50, P80 y P95, con una vida media de 60 días en la ponderación del historial y correcciones de margen basadas en los últimos 40 pronósticos evaluados. Es el núcleo estadístico de BeeverForge Enterprise, sin la simulación de colas ni los calendarios laborales.",
          "En la prueba de tamaño de muestra reservamos 130 tickets y repetimos 4.000 particiones aleatorias de entrenamiento y prueba por tamaño. Las coberturas son medianas. Los intervalos describen la variación del P80 pronosticado entre particiones. La simulación cronológica evaluó 510 tickets tras los primeros 20. Aproximamos el inicio con el commit de la rama principal a partir del cual se creó la rama del ticket. En los 37 tickets con un registro explícito de inicio, la diferencia mediana fue de cuatro minutos.",
          "Clasificamos como automático un merge hecho en menos de diez segundos desde la apertura del PR, sin commit, comentario ni push humano."
        ]
      ]
    ],
    "charts": [
      [
        "¿Cuánto varía el plazo P80?",
        "90% central de los plazos pronosticados en torno al valor de referencia en la prueba de remuestreo. Todas las filas usan la misma línea de cero y escala.",
        "Tickets de entrenamiento"
      ],
      [
        "Cobertura tras el cambio de proceso",
        "Porcentaje de los siguientes 130 tickets que terminaron dentro del plazo P80 previsto.",
        "Pronóstico congelado",
        "Pronóstico actualizado",
        "Objetivo del P80"
      ],
      [
        "Tiempo hasta el merge por flujo",
        "Tiempo transcurrido observado en cada grupo. Las barras usan la misma escala, de cero a 14 horas.",
        "Merge automático",
        "Merge humano",
        "Mediana",
        "Percentil 95"
      ]
    ]
  }
};

const sectionIds = ['measurement', 'sample', 'change', 'approval-wait', 'planning', 'method'];
const coverAlt = {
  en: 'An editorial illustration of a brass timing mechanism',
  pt: 'Ilustração editorial de um mecanismo de medição de tempo em latão',
  es: 'Ilustración editorial de un mecanismo de medición del tiempo en latón',
};

function localizedArticle(lang, edition) {
  const figures = charts(edition);
  const title = [edition.title, edition.subtitle].join(' ');
  return {
    title,
    seoTitle: title,
    summary: edition.deck,
    lead: edition.deck,
    category: edition.topic,
    coverAlt: coverAlt[lang],
    coverScope: edition.scope,
    facts: edition.stats.map((label, i) => [label, ['530', '76 min', '3 h 20 min'][i]]),
    sections: edition.sections.map(([heading, paragraphs], i) => ({
      id: lang + '-' + sectionIds[i],
      heading,
      paragraphs,
      figure: figures[sectionIds[i]],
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
