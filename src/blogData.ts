export interface BlogPost {
  slug: string;
  titulo: string;
  resumo: string;
  categoria: string;
  data: string;
  tempoLeitura: string;
  autor: string;
  imagem: string;
  conteudoHtml: string;
  tags: string[];
  faqs: { q: string; a: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "conserto-macbook-curitiba",
    titulo: "Conserto de MacBook em Curitiba: Tela, Bateria, Teclado e Placa — Guia Completo",
    resumo: "MacBook que não liga, bateria estufada, tela com linhas ou teclado falhando? Entenda os reparos mais comuns de MacBook, o que dá para consertar e como a SUNCELL resolve em Curitiba.",
    categoria: "Guia Tecnológico",
    data: "2027-01-01",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/conserto-macbook-curitiba.svg",
    tags: ["MacBook", "Apple", "Notebook", "Placa", "Curitiba"],
    conteudoHtml: `
      <h2>MacBook deu problema: precisa trocar de notebook ou tem conserto?</h2>
      <p>O MacBook é ferramenta de trabalho e estudo para muita gente: quando ele não liga, a tela fica com linhas, a bateria dura poucas horas ou o teclado começa a falhar, a rotina inteira trava junto. A boa notícia é que, na maioria dos casos, o defeito está em um componente específico — tela, bateria, teclado, armazenamento ou placa — e tem reparo pontual, sem precisar trocar de máquina.</p>
      <p>A SUNCELL faz conserto de MacBook no laboratório próprio, dentro do atendimento especializado Apple que já atende iPhone, iPad e Apple Watch: o diagnóstico é gratuito antes de qualquer troca, e você aprova o orçamento sabendo exatamente qual peça precisa de reparo.</p>
      <h2>Reparos mais comuns de MacBook</h2>
      <ul>
        <li><strong>MacBook que não liga ou não carrega:</strong> pode ser bateria, carregador/conector de carga, circuito de energia ou placa — o diagnóstico separa a causa antes de trocar qualquer peça.</li>
        <li><strong>Troca de bateria:</strong> autonomia de poucas horas, desligamento com carga aparente ou tampa/base levantando por bateria estufada — sinal de troca urgente, porque a pressão interna pode danificar teclado, trackpad e carcaça.</li>
        <li><strong>Tela com linhas, manchas ou sem imagem:</strong> defeito no display, no cabo flex da tela ou na saída de vídeo da placa; o teste com monitor externo ajuda a separar tela de placa.</li>
        <li><strong>Teclado ou trackpad falhando:</strong> teclas que não respondem, digitam sozinhas ou trackpad que não clica — pode ser o próprio componente, o cabo flex ou reflexo de bateria estufada pressionando por dentro.</li>
        <li><strong>Lentidão e travamentos:</strong> sistema pesado, armazenamento cheio ou no limite e componentes envelhecidos deixam o MacBook lento; a avaliação indica se é caso de manutenção de software, de armazenamento ou de hardware.</li>
        <li><strong>Danos por líquido:</strong> café, água ou qualquer líquido no teclado pede desligar o aparelho, não tentar carregar e levar para avaliação e limpeza interna/desoxidação o quanto antes.</li>
      </ul>
      <h2>Bateria estufada no MacBook: não force a tampa nem o trackpad</h2>
      <p>Se o MacBook ficou com a base levantada, o trackpad duro ou sem clique, ou o teclado passou a falhar em sequência, a causa provável é bateria estufada. Não pressione a carcaça de volta nem continue usando a máquina na tomada por dias: traga para a troca da bateria o quanto antes, porque a pressão interna pode transformar um reparo de bateria em reparo de teclado, trackpad e carcaça também.</p>
      <h2>Como é o conserto do MacBook na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> testamos bateria, carregamento, tela, teclado, trackpad, armazenamento e placa para encontrar a causa real do defeito.</li>
        <li><strong>Orçamento sem compromisso:</strong> você sabe antes qual peça precisa de troca e o valor exato para o seu modelo de MacBook.</li>
        <li><strong>Reparo no laboratório:</strong> troca do componente ou reparo de placa com microssoldagem, com ferramentas de precisão próprias para equipamentos Apple.</li>
        <li><strong>Testes finais:</strong> inicialização, carregamento, tela, teclado, trackpad, áudio e conexões conferidos antes da entrega.</li>
      </ol>
      <h2>O conserto apaga meus arquivos e programas?</h2>
      <p>A troca de tela, bateria, teclado ou trackpad não apaga, por si só, arquivos e programas, porque eles ficam no armazenamento da máquina. Em reparos de placa ou quando o MacBook não liga, o diagnóstico avalia a situação antes de qualquer intervenção — e manter backup em dia (Time Machine ou nuvem) é a proteção que vale para qualquer manutenção.</p>
      <h2>Onde consertar MacBook em Curitiba?</h2>
      <p>Leve o MacBook em uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende do modelo do MacBook e da peça necessária, e é confirmado após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "MacBook que não liga tem conserto?", a: "Na maioria dos casos, tem. As causas mais comuns são bateria, circuito de carregamento/conector, circuito de energia ou placa. O diagnóstico gratuito testa cada etapa e confirma qual componente precisa de reparo antes de qualquer troca." },
      { q: "A base do MacBook levantou e o trackpad ficou duro: o que é?", a: "Geralmente é bateria estufada pressionando a carcaça e o trackpad por dentro. Não pressione a base de volta nem force o clique: traga para a troca da bateria o quanto antes para não danificar teclado, trackpad e carcaça." },
      { q: "Tela do MacBook com linhas é defeito de tela ou de placa?", a: "Pode ser dos dois: display, cabo flex da tela ou saída de vídeo da placa. O teste com monitor externo e o diagnóstico na bancada separam uma causa da outra antes do orçamento." },
      { q: "Caiu líquido no MacBook: o que fazer?", a: "Desligue o aparelho, não tente ligar nem carregar e não coloque no arroz. Traga para avaliação e limpeza/desoxidação o quanto antes — quanto mais rápido o atendimento, maiores as chances de recuperar a placa." },
      { q: "Quanto custa consertar um MacBook?", a: "Depende do modelo e da peça necessária. Na SUNCELL, o diagnóstico e o orçamento são 100% gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "celular-sem-sinal-sem-rede-curitiba",
    titulo: "Celular Sem Sinal ou Sem Rede: Causas no Chip, na Antena e na Placa — Curitiba",
    resumo: "O celular ficou sem sinal, sem rede ou só com chamadas de emergência? Entenda o que testar com chip e configurações, quando é antena ou placa e como a SUNCELL resolve em Curitiba.",
    categoria: "Guia de Emergência",
    data: "2027-01-01",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/celular-sem-sinal-sem-rede-curitiba.svg",
    tags: ["Sem Sinal", "Antena", "Placa", "Chip", "Curitiba"],
    conteudoHtml: `
      <h2>Celular sem sinal: é a operadora, o chip ou o aparelho?</h2>
      <p>Ficar sem sinal é ficar sem tudo: sem ligações, sem internet móvel, sem Pix e sem aplicativos de mensagem fora do Wi-Fi. O aviso pode ser “sem serviço”, “somente chamadas de emergência” ou simplesmente as barrinhas de sinal zeradas — e a causa nem sempre é a operadora.</p>
      <p>Chip danificado, configuração de rede, queda que soltou o conector da antena e defeito no circuito de sinal da placa produzem sintomas parecidos. Por isso, vale testar o que é simples primeiro — e, se o problema continuar, o diagnóstico de bancada separa defeito de antena de defeito de placa antes de trocar qualquer peça.</p>
      <h2>O que testar antes de levar para a assistência</h2>
      <ol>
        <li><strong>Ative e desative o modo avião</strong> por alguns segundos e reinicie o aparelho: força uma nova busca de rede e descarta travamento momentâneo.</li>
        <li><strong>Teste o seu chip em outro celular:</strong> se o chip também ficar sem sinal no outro aparelho, o problema é do chip ou da linha — a operadora resolve com a troca do chip.</li>
        <li><strong>Teste outro chip no seu celular:</strong> se um chip que funciona em outro aparelho também ficar sem rede no seu, a suspeita passa para o aparelho.</li>
        <li><strong>Confira as configurações de rede:</strong> seleção de rede em automático e tipo de rede preferencial compatível com o aparelho; após troca de aparelho ou restauração, esses ajustes podem ficar manuais.</li>
        <li><strong>Observe o histórico:</strong> o sinal sumiu depois de uma queda, de molhar o aparelho ou de uma troca de tela/bateria? Essa informação direciona o diagnóstico para antena, conector ou placa.</li>
      </ol>
      <h2>Causas de hardware mais comuns</h2>
      <ul>
        <li><strong>Conector ou cabo da antena solto/danificado:</strong> quedas podem soltar o conector interno da antena; o sinal fica fraco, oscilando ou some de vez, mesmo com o chip funcionando.</li>
        <li><strong>Leitor de chip com defeito:</strong> o aparelho não reconhece o chip, pede o chip repetidamente ou perde a rede ao movimentar o celular.</li>
        <li><strong>Oxidação por umidade:</strong> suor, chuva ou vapor oxidam os contatos da antena e do leitor de chip, gerando sinal fraco e quedas intermitentes que pioram com o tempo.</li>
        <li><strong>Defeito no circuito de sinal da placa:</strong> quando antena, conector e leitor estão íntegros, a causa pode estar no circuito de radiofrequência da placa — caso de reparo de placa com microssoldagem.</li>
        <li><strong>Dano após outro reparo:</strong> antena mal reconectada em uma troca de tela ou de bateria anterior pode deixar o sinal fraco desde então; a revisão interna confirma.</li>
      </ul>
      <h2>Sinal fraco em um lugar só é defeito do celular?</h2>
      <p>Nem sempre. Se o sinal some sempre no mesmo endereço e funciona bem em outros lugares, pode ser cobertura da operadora naquele ponto. O sinal é defeito provável do aparelho quando ele fica sem rede em vários lugares, enquanto outros celulares da mesma operadora funcionam normalmente ao lado dele.</p>
      <h2>Como é o conserto na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> testamos chip e leitor, configurações de rede, conector e cabo da antena e, quando necessário, o circuito de sinal da placa com microscópio e multímetro.</li>
        <li><strong>Orçamento sem compromisso:</strong> você aprova o serviço sabendo a causa e o valor exato para o seu modelo.</li>
        <li><strong>Reparo direcionado:</strong> reconexão ou troca da antena/conector, limpeza de contatos oxidados ou reparo de placa, conforme o diagnóstico — sem trocar peça além do necessário.</li>
        <li><strong>Testes finais:</strong> ligações, dados móveis, Wi-Fi e estabilidade do sinal conferidos antes da entrega.</li>
      </ol>
      <h2>Onde consertar celular sem sinal em Curitiba?</h2>
      <p>Leve o aparelho em uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende do modelo do aparelho e da causa do defeito, e é confirmado após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "Celular sem sinal é problema do chip ou do aparelho?", a: "Teste o seu chip em outro celular e outro chip no seu: se o seu chip falha nos dois aparelhos, é chip ou linha (a operadora troca o chip); se outro chip funciona em outro aparelho mas não no seu, a suspeita é do aparelho — antena, leitor de chip ou placa." },
      { q: "O sinal sumiu depois de uma queda: o que pode ser?", a: "A queda pode soltar ou danificar o conector interno da antena, deixando o sinal fraco, oscilando ou zerado. O diagnóstico abre o aparelho e confere antena e conectores antes de avaliar a placa." },
      { q: "Celular só faz chamadas de emergência: tem conserto?", a: "Na maioria dos casos, tem. Depois de descartar chip, configurações de rede e cobertura da operadora, as causas prováveis são antena/conector, leitor de chip ou circuito de sinal da placa — todos avaliados no diagnóstico gratuito." },
      { q: "Umidade pode deixar o celular sem rede?", a: "Pode. A oxidação nos contatos da antena e do leitor de chip gera sinal fraco e quedas intermitentes. A limpeza/desoxidação dos contatos é o primeiro passo avaliado na bancada." },
      { q: "Quanto custa consertar o sinal do celular?", a: "Depende do modelo e de a causa ser antena, conector, leitor de chip ou placa. Na SUNCELL, o diagnóstico e o orçamento são 100% gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "conserto-apple-watch-curitiba",
    titulo: "Conserto de Apple Watch em Curitiba: Tela, Bateria e Coroa — Guia Completo",
    resumo: "O Apple Watch trincou, a bateria não dura ou a coroa travou? Entenda os reparos mais comuns, o que dá para consertar e como a SUNCELL resolve em Curitiba.",
    categoria: "Guia Tecnológico",
    data: "2026-12-29",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/conserto-apple-watch-curitiba.svg",
    tags: ["Apple Watch", "Smartwatch", "Tela", "Bateria", "Curitiba"],
    conteudoHtml: `
      <h2>Apple Watch quebrou: precisa trocar o relógio ou tem conserto?</h2>
      <p>O Apple Watch virou extensão do iPhone: recebe ligações, mede treino, acompanha sono e saúde. Quando a tela trinca numa batida, a bateria passa a durar poucas horas ou a coroa digital trava, muita gente acha que só resta comprar outro — mas, na maioria dos casos, o defeito é de um componente específico e tem reparo pontual.</p>
      <p>A SUNCELL faz conserto de Apple Watch no laboratório próprio, com diagnóstico gratuito antes de qualquer troca: tela, bateria, botões e placa são avaliados separadamente, e você aprova o orçamento sabendo exatamente qual peça precisa de reparo.</p>
      <h2>Reparos mais comuns de Apple Watch</h2>
      <ul>
        <li><strong>Troca de tela/vidro:</strong> trincas por queda ou batida, manchas, linhas ou touch que não responde em parte da tela.</li>
        <li><strong>Troca de bateria:</strong> bateria que dura poucas horas, relógio desligando antes do fim do dia ou tampa traseira levantando por bateria estufada — sinal de troca urgente.</li>
        <li><strong>Coroa digital e botão lateral falhando:</strong> coroa que não gira, gira travando ou não responde ao toque; botão lateral afundado ou sem clique.</li>
        <li><strong>Relógio que não liga ou não carrega:</strong> pode ser bateria, base de carregamento interna, conector ou placa — o diagnóstico separa a causa.</li>
        <li><strong>Danos por água:</strong> mesmo nos modelos resistentes à água, vedações envelhecem; após contato com líquidos e falhas, a avaliação e a limpeza interna/desoxidação são o primeiro passo.</li>
      </ul>
      <h2>Bateria estufada no Apple Watch: atenção redobrada</h2>
      <p>Se a tela do Apple Watch começou a levantar, descolar nas bordas ou o relógio ficou com a tampa traseira solta, a causa provável é bateria estufada. Não pressione a tela de volta nem continue usando o relógio no pulso: traga para a troca da bateria o quanto antes, porque a pressão interna pode quebrar o display e transformar um reparo de bateria em reparo de tela também.</p>
      <h2>Como é o conserto do Apple Watch na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> testamos tela, touch, bateria, coroa, botões, carregamento e sensores para encontrar a causa real.</li>
        <li><strong>Orçamento sem compromisso:</strong> você sabe antes qual peça precisa de troca e o valor exato para o seu modelo e tamanho de caixa.</li>
        <li><strong>Reparo no laboratório:</strong> troca do componente com ferramentas de precisão próprias para smartwatch, um aparelho pequeno e delicado.</li>
        <li><strong>Testes finais:</strong> touch, coroa, botão lateral, carregamento, sensores e pareamento com o iPhone conferidos antes da entrega.</li>
      </ol>
      <h2>O conserto apaga meus dados e configurações?</h2>
      <p>A troca de tela, bateria ou botões não apaga, por si só, dados e configurações do relógio. Em reparos de placa ou quando o aparelho não liga, o diagnóstico avalia a situação antes — e manter o iPhone com backup em dia mantém também o Apple Watch protegido.</p>
      <h2>Onde consertar Apple Watch em Curitiba?</h2>
      <p>Leve o relógio em uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende do modelo do Apple Watch e da peça necessária, e é confirmado após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "Apple Watch com a tela trincada tem conserto?", a: "Tem. A troca da tela/vidro é um dos reparos mais comuns e resolve trincas, manchas e falhas de touch causadas pela quebra. O diagnóstico gratuito confirma se o defeito é só na tela ou se há outro componente afetado." },
      { q: "A tela do Apple Watch levantou: o que pode ser?", a: "Geralmente é bateria estufada pressionando a tela por dentro. Não pressione a tela de volta nem continue usando no pulso: traga para a troca da bateria o quanto antes para não danificar também o display." },
      { q: "Bateria do Apple Watch dura poucas horas: precisa trocar?", a: "Com o desgaste natural, a bateria perde autonomia. Se o relógio desliga antes do fim do dia mesmo com uso normal, a troca da bateria costuma resolver — o diagnóstico confirma o estado dela antes da troca." },
      { q: "Apple Watch molhou e parou de funcionar: tem jeito?", a: "Pode ter. Mesmo modelos resistentes à água perdem vedação com o tempo. Não tente carregar o relógio molhado e traga para avaliação e limpeza/desoxidação o quanto antes — quanto mais rápido, maiores as chances de recuperação." },
      { q: "Quanto custa consertar o Apple Watch?", a: "Depende do modelo, do tamanho da caixa e da peça necessária. Na SUNCELL, o diagnóstico e o orçamento são 100% gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "celular-toque-fantasma-touch-falhando-curitiba",
    titulo: "Celular com Toque Fantasma ou Touch Falhando: Causas e Conserto em Curitiba",
    resumo: "A tela do celular toca sozinha, abre aplicativos sem você encostar ou parou de responder em uma faixa? Entenda as causas do toque fantasma e como a SUNCELL resolve em Curitiba.",
    categoria: "Guia de Emergência",
    data: "2026-12-29",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/celular-toque-fantasma-touch-falhando-curitiba.svg",
    tags: ["Toque Fantasma", "Touch", "Tela", "Display", "Curitiba"],
    conteudoHtml: `
      <h2>A tela toca sozinha ou não responde: o que é o toque fantasma?</h2>
      <p>Toque fantasma é quando o celular age como se alguém estivesse tocando na tela: aplicativos abrem sozinhos, o texto digita letras que você não apertou, a tela rola sem comando. O problema irmão é o touch falhando: uma faixa da tela não responde, o toque atrasa ou só funciona em parte do display.</p>
      <p>Os dois sintomas têm causas parecidas — e nem sempre a culpa é da tela. Carregador inadequado, película mal aplicada, umidade e até bateria estufada podem gerar toque fantasma. Por isso, o diagnóstico vem antes de trocar qualquer peça.</p>
      <h2>Causas mais comuns do toque fantasma e do touch falhando</h2>
      <ul>
        <li><strong>Display danificado por dentro:</strong> quedas podem danificar a camada sensível ao toque sem trincar o vidro — o sintoma aparece dias depois, com toques aleatórios ou faixas mortas.</li>
        <li><strong>Carregador ou cabo de baixa qualidade:</strong> interferência elétrica de carregadores paralelos pode fazer a tela tocar sozinha justamente enquanto carrega. Se o problema só aparece na tomada, desconfie do carregador.</li>
        <li><strong>Película ou capa pressionando a tela:</strong> película mal aplicada, com bolha nas bordas, ou capa apertando o display pode gerar toques indevidos.</li>
        <li><strong>Umidade e oxidação:</strong> suor, chuva ou vapor do banheiro oxidam o conector da tela e geram toques fantasma intermitentes.</li>
        <li><strong>Bateria estufada:</strong> a bateria inchada pressiona o display por dentro e causa toques aleatórios, manchas e faixas sem resposta — nesse caso, a troca da bateria é urgente.</li>
        <li><strong>Falha de software:</strong> após uma atualização ou com o sistema travado, o touch pode falhar de forma geral — vale descartar software antes de abrir o aparelho.</li>
      </ul>
      <h2>O que testar antes de levar para a assistência</h2>
      <ol>
        <li><strong>Retire película e capa</strong> e teste a tela limpa, sem nada pressionando o display.</li>
        <li><strong>Troque o carregador:</strong> se o toque fantasma só acontece carregando, teste com um carregador e cabo de qualidade.</li>
        <li><strong>Reinicie o aparelho:</strong> descarta travamento momentâneo de software.</li>
        <li><strong>Observe o padrão:</strong> é numa faixa específica da tela? Só quando esquenta? Só carregando? Essa informação acelera o diagnóstico na bancada.</li>
      </ol>
      <p>Se o problema continuar depois desses testes — ou se houver faixa da tela sem resposta — o defeito é de hardware e precisa de bancada.</p>
      <h2>Como é o conserto na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> testamos o touch em toda a superfície da tela, o conector do display, a bateria e, quando necessário, um display de teste para separar defeito de tela de defeito de placa.</li>
        <li><strong>Orçamento sem compromisso:</strong> você aprova o serviço sabendo a causa e o valor exato para o seu modelo.</li>
        <li><strong>Reparo direcionado:</strong> limpeza e reconexão de contatos, troca da bateria estufada ou troca do display, conforme o diagnóstico — sem trocar peça além do necessário.</li>
        <li><strong>Testes finais:</strong> toque conferido em toda a tela, digitação, gestos e carregamento testados antes da entrega.</li>
      </ol>
      <h2>Trocar a tela apaga meus dados?</h2>
      <p>Não. A troca do display ou da bateria não apaga fotos, arquivos ou aplicativos. Como em qualquer manutenção, manter o backup em dia é sempre recomendado.</p>
      <h2>Onde consertar toque fantasma e touch falhando em Curitiba?</h2>
      <p>Leve o aparelho em uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende do modelo do aparelho e da causa do defeito, e é confirmado após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "O que causa toque fantasma no celular?", a: "As causas mais comuns são display danificado por dentro após queda, carregador de baixa qualidade gerando interferência, película mal aplicada, umidade no conector da tela e bateria estufada pressionando o display. O diagnóstico gratuito separa uma causa da outra." },
      { q: "Toque fantasma só acontece quando o celular está carregando: o que é?", a: "Provavelmente interferência do carregador ou do cabo. Teste com um carregador e cabo de qualidade; se o problema sumir fora da tomada, não é defeito da tela. Se continuar, traga para o diagnóstico." },
      { q: "Uma faixa da tela parou de responder ao toque: precisa trocar a tela?", a: "Na maioria dos casos, faixa morta é defeito na camada de toque do display e a troca da tela resolve. Antes, o diagnóstico com display de teste confirma se a causa é a tela, o conector ou a placa." },
      { q: "Bateria estufada pode causar toque fantasma?", a: "Pode. A bateria inchada pressiona o display por dentro e gera toques aleatórios, manchas e faixas sem resposta. Nesse caso, a troca da bateria é urgente, antes que ela danifique a tela." },
      { q: "Quanto custa consertar o toque fantasma do celular?", a: "Depende do modelo e de a causa ser tela, bateria, conector ou placa. Na SUNCELL, o diagnóstico e o orçamento são 100% gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "celular-sem-vibrar-botoes-falhando-curitiba",
    titulo: "Celular Sem Vibrar e Botões Falhando: Causas e Conserto em Curitiba",
    resumo: "O celular parou de vibrar, o botão de volume não responde ou o botão de ligar está afundado? Entenda as causas mais comuns, o que dá para consertar e como a SUNCELL resolve em Curitiba.",
    categoria: "Guia Tecnológico",
    data: "2026-12-25",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/celular-sem-vibrar-botoes-falhando-curitiba.svg",
    tags: ["Botões", "Vibração", "Botão Power", "Volume", "Curitiba"],
    conteudoHtml: `
      <h2>Botão falhando e celular sem vibrar: defeito pequeno, incômodo grande</h2>
      <p>Botões e vibração parecem detalhes, mas fazem parte do uso o dia todo: é o botão de ligar que acende a tela, o volume que você ajusta sem olhar e a vibração que avisa da ligação no bolso ou na reunião. Quando um deles falha, o celular continua "funcionando" — mas usar o aparelho vira um exercício de paciência, e o defeito costuma piorar com o tempo.</p>
      <p>A boa notícia: na maioria dos casos, trata-se de reparo pontual de um componente — o botão, o cabo flex que o liga à placa ou o motor de vibração — e não de condenação do aparelho. O diagnóstico gratuito separa uma causa da outra antes de qualquer troca.</p>
      <h2>Sinais de que os botões ou a vibração precisam de reparo</h2>
      <ul>
        <li><strong>Botão de ligar afundado ou sem o "clique":</strong> você aperta e nada acontece, ou precisa apertar várias vezes.</li>
        <li><strong>Volume que não responde</strong> ou sobe e desce sozinho, como se o botão estivesse pressionado.</li>
        <li><strong>Celular não vibra</strong> em ligações e notificações, mesmo com a vibração ativada nas configurações.</li>
        <li><strong>Vibração fraca ou com ruído estranho</strong>, como um zumbido metálico dentro do aparelho.</li>
        <li><strong>Botão solto ou caído</strong> após uma queda.</li>
      </ul>
      <h2>Quais são as causas mais comuns?</h2>
      <p><strong>Desgaste do botão ou do cabo flex:</strong> os botões se ligam à placa por um cabo flex fino. Com o uso e o tempo, o contato desgasta, o flex trinca ou o botão perde a mola do clique.</p>
      <p><strong>Queda ou pressão:</strong> uma queda pode afundar o botão na carcaça, quebrar o suporte interno ou soltar o conector do flex — às vezes a tela nem trinca, mas o botão para.</p>
      <p><strong>Motor de vibração queimado ou solto:</strong> a vibração é gerada por um motorzinho interno. Ele pode queimar, travar ou se soltar dos contatos após uma queda, o que explica a vibração fraca ou com ruído.</p>
      <p><strong>Oxidação:</strong> umidade e contato com líquidos oxidam os contatos de botões e do motor de vibração. Nesses casos, o reparo pode envolver limpeza ou desoxidação antes da troca de peças.</p>
      <h2>Configuração ou defeito? Um teste rápido</h2>
      <p>Antes de concluir que é defeito, confira: a vibração está ativada nas configurações de som e nas notificações? O modo "Não Perturbe" ou o modo silencioso total estão desligados? Reiniciar o aparelho também descarta uma falha momentânea de software. Se mesmo assim o celular não vibra — ou se o problema é no botão físico, que afundou ou perdeu o clique — é defeito de hardware e precisa de bancada.</p>
      <h2>Como é o conserto de botões e vibração na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> testamos botões, cabo flex, motor de vibração e contatos para encontrar a causa real.</li>
        <li><strong>Orçamento sem compromisso:</strong> você sabe antes qual peça precisa de troca e o valor exato para o seu modelo.</li>
        <li><strong>Troca do componente:</strong> botão, flex ou motor de vibração substituídos, com limpeza dos contatos quando há oxidação.</li>
        <li><strong>Testes finais:</strong> clique e resposta de todos os botões, vibração em ligação e notificações e carregamento conferidos antes da entrega.</li>
      </ol>
      <h2>O conserto apaga meus dados?</h2>
      <p>Não. A troca de botões, do cabo flex ou do motor de vibração não apaga fotos, arquivos ou aplicativos. Como em qualquer manutenção, manter o backup em dia é sempre recomendado.</p>
      <h2>Onde consertar botões e vibração do celular em Curitiba?</h2>
      <p>Leve o aparelho em uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende do modelo do aparelho e da peça necessária, e é confirmado após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "Celular parou de vibrar: é defeito ou configuração?", a: "Primeiro confira se a vibração está ativada nas configurações de som e se o modo Não Perturbe está desligado, e reinicie o aparelho. Se continuar sem vibrar, a causa provável é o motor de vibração ou seus contatos — o diagnóstico gratuito confirma." },
      { q: "Botão de volume sobe e desce sozinho: o que pode ser?", a: "Geralmente é o botão ou o cabo flex com mau contato, fazendo o aparelho interpretar pressões que você não fez. A troca do botão ou do flex resolve, após o diagnóstico confirmar a peça com defeito." },
      { q: "Botão de ligar afundado tem conserto?", a: "Tem. Pode ser o botão, o suporte interno ou o cabo flex danificado, muitas vezes após uma queda. O diagnóstico mostra qual componente trocar — é um reparo pontual, sem trocar outras peças." },
      { q: "A troca de botões apaga meus dados?", a: "Não. A troca de botões, do cabo flex ou do motor de vibração não apaga fotos, arquivos ou aplicativos. Manter o backup em dia é sempre recomendado antes de qualquer manutenção." },
      { q: "Quanto custa consertar o botão ou a vibração do celular?", a: "Depende do modelo e da peça necessária. Na SUNCELL, o diagnóstico e o orçamento são 100% gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "iphone-tela-verde-branca-o-que-fazer-curitiba",
    titulo: "iPhone com Tela Verde ou Branca: Causas, o Que Fazer e Conserto em Curitiba",
    resumo: "A tela do iPhone ficou verde, branca ou com linhas do nada? Entenda as causas mais comuns — display, conector e placa —, o que tentar antes e como a SUNCELL resolve em Curitiba.",
    categoria: "Guia de Emergência",
    data: "2026-12-25",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/iphone-tela-verde-branca-o-que-fazer-curitiba.svg",
    tags: ["iPhone", "Tela Verde", "Tela Branca", "Display", "Curitiba"],
    conteudoHtml: `
      <h2>A tela do iPhone ficou verde ou branca de repente: e agora?</h2>
      <p>É um dos defeitos que mais assustam: o iPhone estava normal e, de repente, a tela fica toda verde, toda branca, esverdeada nas bordas ou cheia de linhas — às vezes depois de uma queda, às vezes sem nenhum motivo aparente, até mesmo durante uma atualização do sistema.</p>
      <p>Apesar do susto, em muitos casos o aparelho continua vivo por trás da tela: ele vibra, toca e recebe ligações. O defeito costuma estar no display, na conexão entre a tela e a placa ou, em casos específicos, na própria placa — e cada causa pede um reparo diferente. Por isso o diagnóstico vem antes de qualquer troca.</p>
      <h2>Causas mais comuns da tela verde ou branca no iPhone</h2>
      <ul>
        <li><strong>Display danificado:</strong> quedas e pressão podem danificar o painel por dentro, mesmo sem trinca visível no vidro. O sintoma clássico é a tela verde, branca ou com linhas verticais.</li>
        <li><strong>Conector da tela solto ou oxidado:</strong> um impacto pode soltar parcialmente o conector do display; umidade e líquidos oxidam os contatos e geram imagem esverdeada ou falha total de imagem.</li>
        <li><strong>Falha após atualização:</strong> alguns aparelhos apresentam a tela esverdeada ou branca logo após atualizar o sistema — nesses casos, vale descartar software antes de abrir o aparelho.</li>
        <li><strong>Defeito de placa:</strong> quando nem com outro display a imagem normaliza, a causa pode estar em componentes da placa, reparáveis com microssoldagem no laboratório.</li>
      </ul>
      <h2>O que tentar antes de levar para a assistência</h2>
      <ol>
        <li><strong>Force a reinicialização</strong> do iPhone (a combinação de botões varia por modelo): descarta travamento de software e, em falhas após atualização, pode normalizar a imagem.</li>
        <li><strong>Deixe a bateria descarregar por completo e recarregue</strong>, se a reinicialização forçada não for possível — alguns aparelhos voltam a responder depois do ciclo completo.</li>
        <li><strong>Não pressione a tela nem tente "encaixar" nada:</strong> pressionar um display danificado pode espalhar o defeito e encarecer o reparo.</li>
        <li><strong>Se caiu na água ou pegou umidade, não ligue nem carregue:</strong> traga para desoxidação o quanto antes.</li>
      </ol>
      <p>Se a tela continuar verde ou branca depois dessas tentativas, o defeito é de hardware e precisa de bancada.</p>
      <h2>Como é o conserto na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> testamos o seu display, os conectores e, quando necessário, um display de teste para separar defeito de tela de defeito de placa.</li>
        <li><strong>Orçamento sem compromisso:</strong> você aprova o serviço sabendo a causa e o valor exato para o seu modelo.</li>
        <li><strong>Reparo direcionado:</strong> reconexão e limpeza de contatos, troca do display ou reparo de placa com microssoldagem, conforme o diagnóstico — sem trocar peça além do necessário.</li>
        <li><strong>Testes finais:</strong> imagem, brilho, touch, Face ID e sensores conferidos antes da entrega.</li>
      </ol>
      <h2>Trocar a tela apaga meus dados?</h2>
      <p>Não. A troca do display ou o reparo de conexão não apaga fotos, arquivos ou aplicativos. Se o aparelho não liga ou não dá imagem, o diagnóstico avalia também a integridade dos dados — e manter o backup em dia é sempre recomendado.</p>
      <h2>Onde consertar iPhone com tela verde ou branca em Curitiba?</h2>
      <p>Traga o aparelho para uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende do modelo do iPhone e da causa do defeito, e é confirmado após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "iPhone com tela verde tem conserto ou precisa trocar o aparelho?", a: "Na maioria dos casos tem conserto: a causa costuma ser o display, o conector da tela ou, em casos específicos, a placa — todos reparáveis. O diagnóstico gratuito com display de teste mostra qual é a causa antes de qualquer troca." },
      { q: "A tela ficou verde depois da atualização do iOS. É defeito?", a: "Pode ser falha de software da atualização ou defeito de display que coincidiu com ela. Force a reinicialização do aparelho; se a imagem não normalizar, traga para o diagnóstico gratuito descartar hardware." },
      { q: "Tela branca ou verde sem queda: o que pode ser?", a: "Display pode falhar sem queda, por desgaste interno, pressão no bolso ou bolsa, umidade nos contatos ou defeito de placa. Só o diagnóstico com testes separa uma causa da outra." },
      { q: "Trocar a tela do iPhone apaga meus dados?", a: "Não. A troca do display não apaga fotos, arquivos ou aplicativos. Manter o backup em dia é sempre recomendado antes de qualquer manutenção." },
      { q: "Quanto custa consertar a tela verde ou branca do iPhone?", a: "Depende do modelo e de a causa ser display, conector ou placa. Na SUNCELL, o diagnóstico e o orçamento são 100% gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "troca-tampa-traseira-celular-curitiba",
    titulo: "Tampa Traseira do Celular Trincada: Troca de Vidro Traseiro e Carcaça em Curitiba",
    resumo: "A tampa traseira do celular trincou ou quebrou? Entenda os riscos de continuar usando, a diferença entre troca do vidro traseiro e da carcaça e como a SUNCELL faz o reparo em Curitiba.",
    categoria: "Guia Tecnológico",
    data: "2026-12-22",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/troca-tampa-traseira-celular-curitiba.svg",
    tags: ["Tampa Traseira", "Vidro Traseiro", "Carcaça", "Troca de Tampa", "Curitiba"],
    conteudoHtml: `
      <h2>Tampa traseira trincada é só estética?</h2>
      <p>Não. A tampa traseira — o vidro ou a carcaça da parte de trás do celular — protege a bateria, a placa e os componentes internos contra poeira e umidade. Quando ela trinca ou quebra, o aparelho perde essa vedação, os cacos podem soltar fragmentos de vidro e uma nova queda tende a causar um dano bem maior do que causaria com a tampa inteira.</p>
      <p>Além disso, em muitos modelos a tampa traseira participa do funcionamento do carregamento sem fio e do NFC. Tampa empenada, descolando ou com o vidro solto pode prejudicar essas funções e até pressionar a bateria.</p>
      <h2>Sinais de que é hora de trocar a tampa traseira</h2>
      <ul>
        <li><strong>Trincas em teia de aranha</strong> após uma queda, mesmo que o celular continue funcionando.</li>
        <li><strong>Cantos quebrados ou faltando pedaços</strong> do vidro traseiro.</li>
        <li><strong>Tampa descolando ou levantada</strong> nas bordas — pode indicar bateria estufada por baixo, o que exige atenção imediata.</li>
        <li><strong>Carregamento sem fio falhando</strong> depois da queda.</li>
        <li><strong>Poeira ou umidade entrando</strong> pelas trincas, inclusive na lente da câmera.</li>
      </ul>
      <p>Se a tampa estiver levantada como se algo empurrasse de dentro para fora, não pressione de volta: pode ser a bateria estufada, e forçar a tampa pode danificar a tela e a placa. Leve o aparelho para diagnóstico o quanto antes.</p>
      <h2>Vidro traseiro ou carcaça: qual troca o seu celular precisa?</h2>
      <p>Depende do modelo e da extensão do dano. Em aparelhos com traseira de vidro colado, a troca pode ser só do vidro traseiro — em iPhones, a SUNCELL conta com a tecnologia a laser para remover o vidro traseiro com precisão, sem desmontar o aparelho inteiro. Quando o dano atinge a estrutura, as bordas ou os encaixes, a troca da carcaça completa é o caminho indicado. O diagnóstico gratuito define qual serviço resolve o seu caso, sem trocar peça além do necessário.</p>
      <h2>Como é a troca de tampa traseira na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> avaliamos a tampa, a carcaça, a bateria e se a queda afetou tela, câmeras ou placa.</li>
        <li><strong>Orçamento sem compromisso:</strong> você sabe antes se é troca de vidro traseiro ou de carcaça, e o valor exato para o seu modelo.</li>
        <li><strong>Remoção segura da peça danificada:</strong> com as ferramentas adequadas para cada modelo, incluindo remoção a laser do vidro traseiro quando aplicável.</li>
        <li><strong>Limpeza interna e vedação:</strong> retiramos fragmentos de vidro e poeira antes de fechar o aparelho.</li>
        <li><strong>Testes finais:</strong> câmeras, carregamento com e sem fio, botões e encaixe da tampa conferidos antes da entrega.</li>
      </ol>
      <h2>Trocar a tampa traseira apaga meus dados?</h2>
      <p>Não. A troca da tampa traseira ou da carcaça não apaga fotos, arquivos ou aplicativos. Como em qualquer manutenção, manter o backup em dia é sempre recomendado.</p>
      <h2>Onde trocar a tampa traseira do celular em Curitiba?</h2>
      <p>Leve o aparelho em uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende do modelo do aparelho e da peça necessária, e é confirmado após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "Posso continuar usando o celular com a tampa traseira trincada?", a: "Poder, pode, mas não é recomendado: a tampa trincada perde a vedação contra poeira e umidade, solta fragmentos de vidro e deixa bateria e placa expostas a um dano maior na próxima queda. Uma capinha segura por poucos dias, mas não substitui a troca." },
      { q: "Qual a diferença entre trocar o vidro traseiro e trocar a carcaça?", a: "A troca do vidro traseiro substitui só o vidro de trás, indicada quando a estrutura está intacta — em iPhones, a SUNCELL usa tecnologia a laser para essa remoção. A troca de carcaça substitui a estrutura completa e é indicada quando há dano nas bordas, encaixes ou empenamento." },
      { q: "Tampa traseira levantada é perigoso?", a: "Pode ser sinal de bateria estufada empurrando a tampa. Não pressione a tampa de volta nem continue carregando o aparelho por longos períodos: traga para o diagnóstico gratuito, pois bateria estufada precisa de troca." },
      { q: "A troca da tampa traseira apaga meus dados?", a: "Não. A troca da tampa ou da carcaça não apaga fotos, arquivos ou aplicativos. Manter o backup em dia é sempre recomendado antes de qualquer manutenção." },
      { q: "Quanto custa trocar a tampa traseira do celular?", a: "Depende do modelo e de ser troca de vidro traseiro ou de carcaça. Na SUNCELL, o diagnóstico e o orçamento são gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "conserto-tablet-ipad-curitiba",
    titulo: "Conserto de Tablet e iPad em Curitiba: Tela, Bateria e Placa — Guia Completo",
    resumo: "Tablet ou iPad com tela quebrada, bateria fraca, que não carrega ou não liga? Veja os defeitos mais comuns, o que dá para consertar e como a SUNCELL atende tablets em Curitiba.",
    categoria: "Guia Tecnológico",
    data: "2026-12-22",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/conserto-tablet-ipad-curitiba.svg",
    tags: ["Tablet", "iPad", "Conserto de Tablet", "Troca de Tela", "Curitiba"],
    conteudoHtml: `
      <h2>Tablet e iPad também têm conserto</h2>
      <p>Muita gente guarda o tablet quebrado na gaveta achando que não vale a pena consertar — ou que nem existe assistência para ele. Existe: a SUNCELL conserta tablets e iPads com a mesma estrutura usada nos celulares, incluindo troca de tela, troca de bateria, conector de carga e reparo de placa com microssoldagem.</p>
      <p>Para quem usa o tablet para estudar, trabalhar, atender clientes ou entreter as crianças, o conserto costuma devolver o aparelho ao uso por uma fração do caminho de comprar outro — e o diagnóstico é gratuito, então você só decide depois de saber o que o aparelho precisa.</p>
      <h2>Defeitos mais comuns em tablets e iPads</h2>
      <ul>
        <li><strong>Tela quebrada ou touch falhando:</strong> o defeito número um, geralmente após queda — às vezes o vidro trinca mas o toque segue funcionando, às vezes o touch para de responder em partes da tela.</li>
        <li><strong>Bateria fraca ou estufada:</strong> tablet que desliga com carga no visor, dura poucas horas ou está levantando a tela.</li>
        <li><strong>Não carrega:</strong> conector de carga com mau contato, sujeira ou dano interno.</li>
        <li><strong>Não liga:</strong> pode ser bateria, conector, botão ou placa — só o diagnóstico separa uma causa da outra.</li>
        <li><strong>Lentidão e travamentos:</strong> armazenamento cheio, sistema desatualizado ou bateria desgastada.</li>
        <li><strong>Danos por líquido:</strong> tablet que caiu na água ou pegou umidade precisa de desoxidação, sem tentar ligar antes.</li>
      </ul>
      <h2>Vale a pena consertar o tablet ou comprar outro?</h2>
      <p>Depende do defeito e do uso que você faz do aparelho. Tela, bateria e conector de carga são reparos pontuais: trocada a peça, o tablet volta a funcionar como antes. Quando o dano é de placa, o laboratório de microssoldagem da SUNCELL permite reparar o componente com defeito em muitos casos, em vez de condenar o aparelho. A decisão fica fácil com o orçamento em mãos: o diagnóstico e o orçamento são gratuitos e sem compromisso.</p>
      <h2>Como é o conserto de tablet e iPad na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> testamos tela, touch, bateria, carregamento e placa para encontrar a causa real do defeito.</li>
        <li><strong>Orçamento sem compromisso:</strong> você aprova o serviço sabendo a peça necessária e o valor para o seu modelo.</li>
        <li><strong>Reparo em bancada antiestática:</strong> troca da peça ou reparo de placa com microssoldagem, conforme o diagnóstico.</li>
        <li><strong>Testes finais:</strong> touch em toda a tela, Wi-Fi, câmeras, som, carregamento e botões conferidos antes da entrega.</li>
      </ol>
      <p>O atendimento cobre iPads e tablets das marcas que a SUNCELL já trabalha nos celulares, como Apple, Samsung e Xiaomi, entre outras. Na dúvida sobre o seu modelo, passe em uma das lojas ou chame no WhatsApp: a avaliação é gratuita.</p>
      <h2>Onde consertar tablet e iPad em Curitiba?</h2>
      <p>Traga o aparelho para uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende do modelo e da peça necessária, e é confirmado após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "A SUNCELL conserta iPad e tablets de quais marcas?", a: "Consertamos iPads e tablets das marcas que já atendemos nos celulares, como Apple, Samsung e Xiaomi, entre outras. Para confirmar o seu modelo, passe em uma das lojas ou chame no WhatsApp — o diagnóstico é gratuito." },
      { q: "Tela de tablet quebrada tem conserto?", a: "Tem. A troca de tela ou do conjunto de touch é o reparo mais comum em tablets e iPads. O diagnóstico confirma se o dano é só no vidro/touch ou se atingiu também o display." },
      { q: "Tablet que não carrega é bateria ou conector?", a: "Pode ser um dos dois — ou sujeira no conector. O diagnóstico gratuito testa carregamento, bateria e conector para indicar a peça certa, sem trocar o que não precisa." },
      { q: "Vale a pena consertar um tablet antigo?", a: "Para defeitos pontuais como tela, bateria e conector, geralmente vale: o aparelho volta ao uso normal. O orçamento gratuito e sem compromisso mostra o valor exato para você decidir com o número na mão." },
      { q: "Quanto custa consertar um tablet ou iPad?", a: "Depende do modelo e da peça necessária. Na SUNCELL, o diagnóstico e o orçamento são 100% gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "celular-sem-som-alto-falante-microfone-curitiba",
    titulo: "Celular Sem Som: Alto-Falante e Microfone com Defeito — Diagnóstico em Curitiba",
    resumo: "Celular sem som na ligação, áudio chiando, microfone que ninguém escuta ou alto-falante estourado? Entenda as causas e como a SUNCELL diagnostica e repara o áudio do celular em Curitiba.",
    categoria: "Guia Tecnológico",
    data: "2026-12-18",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/celular-sem-som-alto-falante-microfone-curitiba.svg",
    tags: ["Alto-Falante", "Microfone", "Celular Sem Som", "Áudio", "Curitiba"],
    conteudoHtml: `
      <h2>Sinais de defeito no áudio do celular</h2>
      <p>Problemas de áudio aparecem de várias formas: você não escuta quem ligou, a outra pessoa não escuta você, o som sai chiando ou distorcido, o alto-falante estoura nos volumes mais altos, o viva-voz não funciona ou o celular só tem som com fone de ouvido conectado.</p>
      <p>Cada sintoma aponta para uma parte diferente do circuito de áudio: o fone de ouvido interno (auricular), o alto-falante principal, o microfone de chamadas, o microfone de gravação ou, em casos mais raros, o circuito de áudio da placa. Confundir a peça certa com a errada é o erro mais comum em reparos de som.</p>
      <h2>O que testar antes de levar para a assistência</h2>
      <ul>
        <li><strong>Retire a capinha e limpe as saídas de som:</strong> poeira e fiapos acumulados na grade do alto-falante e no furinho do microfone abafam o áudio e são a causa mais simples de som baixo.</li>
        <li><strong>Teste uma ligação no viva-voz e outra normal:</strong> se o viva-voz funciona e a ligação normal não, o defeito tende a ser no auricular; se ninguém te escuta em nenhum dos dois, suspeite do microfone.</li>
        <li><strong>Grave um áudio no gravador de voz</strong> e ouça o resultado: isso separa defeito de microfone de defeito de alto-falante.</li>
        <li><strong>Desconecte acessórios Bluetooth</strong> e confira se o som não está sendo enviado para outro aparelho.</li>
        <li><strong>Reinicie o celular</strong> para descartar uma falha momentânea de software.</li>
      </ul>
      <p>Não enfie agulha, clipe ou ar comprimido nas saídas de som para limpar: isso pode furar a tela de proteção e empurrar a sujeira para cima do alto-falante, piorando o defeito. A limpeza interna é feita com o aparelho aberto, na bancada.</p>
      <h2>Como é o reparo de áudio na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> testamos auricular, alto-falante, microfones e gravação, e conferimos se o defeito é sujeira, peça ou placa.</li>
        <li><strong>Limpeza técnica, quando basta:</strong> em parte dos casos, a limpeza interna das grades e dos contatos resolve sem trocar peça.</li>
        <li><strong>Orçamento sem compromisso:</strong> você sabe qual peça precisa de troca antes de autorizar qualquer serviço.</li>
        <li><strong>Troca da peça com defeito:</strong> alto-falante, auricular ou microfone substituídos em bancada antiestática.</li>
        <li><strong>Testes finais:</strong> ligação, viva-voz, gravação de áudio, vídeos e notificações conferidos antes da entrega.</li>
      </ol>
      <p>Quando o defeito está no circuito de áudio da placa, o laboratório de microssoldagem da SUNCELL permite o reparo no nível do componente, sem condenar o aparelho por um problema de som.</p>
      <h2>Trocar alto-falante ou microfone apaga meus dados?</h2>
      <p>Não. O reparo de áudio não apaga fotos, arquivos ou aplicativos. Mesmo assim, manter o backup em dia é sempre recomendado antes de qualquer manutenção.</p>
      <h2>Onde consertar o som do celular em Curitiba?</h2>
      <p>Leve o aparelho em uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende da peça necessária para o modelo do seu aparelho e é confirmado após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "Por que meu celular ficou sem som na ligação?", a: "As causas mais comuns são defeito no auricular (o fone interno de chamadas), sujeira acumulada na saída de som ou falha de software. Testar o viva-voz ajuda a separar: se ele funciona, o problema tende a ser o auricular." },
      { q: "Ninguém me escuta na ligação. É o microfone?", a: "Geralmente sim: microfone de chamadas com defeito ou obstruído por sujeira. Gravar um áudio no gravador de voz confirma — se a gravação sai muda ou chiando, o microfone precisa de limpeza técnica ou troca." },
      { q: "Alto-falante chiando ou estourado tem conserto?", a: "Tem. Chiado e distorção costumam ser desgaste ou dano na membrana do alto-falante, muitas vezes após queda ou contato com umidade. A troca do módulo de alto-falante resolve, após o diagnóstico confirmar a causa." },
      { q: "Limpeza resolve problema de som baixo?", a: "Em muitos casos, sim. Poeira e fiapos nas grades do alto-falante e do microfone abafam o áudio. A limpeza interna é feita com o aparelho aberto; não use agulhas ou ar comprimido em casa, pois isso pode piorar o defeito." },
      { q: "Quanto custa consertar o som do celular?", a: "Depende do modelo e da peça necessária. Na SUNCELL, o diagnóstico e o orçamento são gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "celular-travando-lento-memoria-software-curitiba",
    titulo: "Celular Travando e Lento: Memória, Software ou Hardware? Guia em Curitiba",
    resumo: "Celular travando, lento para abrir aplicativos e esquentando no uso simples? Veja como identificar se a causa é memória cheia, software ou hardware e o que a SUNCELL faz em Curitiba.",
    categoria: "Análise e Dicas",
    data: "2026-12-18",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/celular-travando-lento-memoria-software-curitiba.svg",
    tags: ["Celular Lento", "Celular Travando", "Formatação", "Memória Cheia", "Curitiba"],
    conteudoHtml: `
      <h2>Por que o celular fica lento e travando?</h2>
      <p>Um celular que trava ao abrir aplicativos, demora para responder ao toque e demora até para digitar costuma ter uma destas causas: memória de armazenamento quase cheia, muitos aplicativos rodando e consumindo recursos, sistema desatualizado ou com falhas, bateria desgastada que já não entrega energia com estabilidade, ou — nos casos mais sérios — defeito de hardware na memória ou na placa.</p>
      <p>O sintoma é parecido, mas o conserto é bem diferente para cada causa. É por isso que formatar o aparelho no escuro, sem diagnóstico, às vezes não resolve nada: se a causa for hardware, a lentidão volta em poucos dias.</p>
      <h2>O que você pode fazer em casa, com segurança</h2>
      <ul>
        <li><strong>Confira o armazenamento:</strong> nas configurações, veja quanto espaço livre resta. Com a memória praticamente cheia, o sistema perde fôlego para trabalhar.</li>
        <li><strong>Apague o que não usa:</strong> vídeos repetidos, downloads esquecidos e aplicativos abandonados são os primeiros candidatos — sempre com backup do que importa.</li>
        <li><strong>Atualize o sistema e os aplicativos:</strong> atualizações corrigem falhas que causam travamentos.</li>
        <li><strong>Reinicie o aparelho:</strong> um reinício limpa processos travados e devolve fluidez temporária.</li>
        <li><strong>Observe a bateria:</strong> se a lentidão vem junto de desligamentos e inchaço, o problema pode ser a bateria, não o software.</li>
      </ul>
      <p>Evite instalar aplicativos que prometem acelerar o celular milagrosamente: muitos só consomem mais memória e exibem propaganda. E nunca formate o aparelho sem backup completo — formatação apaga tudo que não estiver salvo.</p>
      <h2>Quando a lentidão é caso de assistência técnica</h2>
      <ul>
        <li>O celular continua travando mesmo depois de liberar espaço e atualizar.</li>
        <li>Ele reinicia sozinho, congela na tela inicial ou nem termina de ligar.</li>
        <li>A lentidão apareceu depois de uma queda ou de contato com água.</li>
        <li>A bateria está estufada, dura poucas horas ou o aparelho esquenta parado.</li>
        <li>Você precisa dos dados que estão no aparelho e não quer arriscar uma formatação.</li>
      </ul>
      <h2>Como é o diagnóstico na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> verificamos armazenamento, saúde da bateria, comportamento do sistema e sinais de defeito de hardware.</li>
        <li><strong>Backup antes de tudo:</strong> quando o serviço envolve formatação ou atualização de software, orientamos e priorizamos a preservação dos seus dados.</li>
        <li><strong>Serviço certo para a causa certa:</strong> limpeza de software, formatação e reinstalação do sistema, troca de bateria ou reparo de placa — só o que o diagnóstico indicar.</li>
        <li><strong>Orçamento sem compromisso:</strong> você aprova o serviço sabendo exatamente o que será feito.</li>
        <li><strong>Testes finais:</strong> abertura de aplicativos, chamadas, câmera e fluidez geral conferidos antes da entrega.</li>
      </ol>
      <p>Formatação e atualização de software fazem parte dos serviços da SUNCELL, assim como backup e limpeza interna. Quando a causa é hardware, o laboratório de microssoldagem permite reparar a placa em vez de condenar o aparelho.</p>
      <h2>Onde levar celular travando em Curitiba?</h2>
      <p>Traga o aparelho para uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende da causa encontrada no diagnóstico e é confirmado na loja antes de qualquer serviço. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "Formatar o celular resolve os travamentos?", a: "Resolve quando a causa é software ou excesso de arquivos e aplicativos. Se a causa for bateria desgastada ou defeito de hardware, a lentidão volta. O diagnóstico gratuito identifica a causa antes de apagar qualquer dado." },
      { q: "Celular lento pode ser a bateria?", a: "Pode. Bateria desgastada ou estufada entrega energia de forma instável e o sistema reduz o desempenho ou desliga o aparelho. Se a lentidão vem com desligamentos e pouca duração, vale testar a bateria." },
      { q: "Vou perder minhas fotos se formatar?", a: "Formatação apaga o que não estiver em backup. Na SUNCELL, backup faz parte do atendimento: antes de formatar ou atualizar o software, orientamos a preservação de fotos, arquivos e conversas." },
      { q: "Memória cheia deixa o celular travando?", a: "Sim. Com o armazenamento praticamente cheio, o sistema não tem espaço para arquivos temporários e atualizações, e tudo fica mais lento. Liberar espaço é o primeiro teste — se não resolver, é caso de diagnóstico." },
      { q: "Quanto custa o diagnóstico de celular lento?", a: "Na SUNCELL, o diagnóstico e o orçamento são 100% gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "troca-camera-celular-foto-embacada-curitiba",
    titulo: "Câmera do Celular Embaçada ou Tremendo: Troca de Câmera em Curitiba",
    resumo: "Foto embaçada, câmera tremendo, manchas na imagem ou câmera que não abre? Entenda as causas mais comuns e como a SUNCELL diagnostica e troca o módulo de câmera em Curitiba.",
    categoria: "Guia Tecnológico",
    data: "2026-12-15",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/troca-camera-celular-foto-embacada-curitiba.svg",
    tags: ["Troca de Câmera", "Câmera Embaçada", "iPhone", "Android", "Curitiba"],
    conteudoHtml: `
      <h2>Sinais de que a câmera do celular precisa de reparo</h2>
      <p>A câmera é um dos componentes que mais sofrem com quedas. Os sintomas mais comuns que recebemos na bancada são: foto embaçada mesmo com a lente limpa, imagem tremendo ou vibrando ao abrir a câmera, manchas e pontos escuros nas fotos, câmera que não foca, tela preta ao abrir o aplicativo de câmera e mensagens de erro ao tentar fotografar.</p>
      <p>Esses defeitos têm causas diferentes. Poeira ou umidade dentro da lente geram manchas e embaçamento. Queda pode danificar o estabilizador óptico, e aí a imagem treme. Já a tela preta ou o erro ao abrir costumam indicar falha no módulo da câmera, no cabo flexível ou nos conectores da placa.</p>
      <h2>O que testar antes de levar para a assistência</h2>
      <ul>
        <li><strong>Limpe a lente por fora:</strong> gordura e poeira sobre o vidro da câmera são a causa mais simples de foto embaçada.</li>
        <li><strong>Retire a capinha:</strong> capinhas mal encaixadas podem cobrir parte da lente ou do flash.</li>
        <li><strong>Reinicie o aparelho</strong> e teste a câmera em outro aplicativo, para descartar falha de software.</li>
        <li><strong>Confira se o defeito é na câmera frontal, na traseira ou nas duas:</strong> essa informação ajuda muito no diagnóstico.</li>
      </ul>
      <p>Se a mancha continua sempre no mesmo lugar da foto, se a imagem treme ou se a câmera não abre, o problema tende a ser físico. Não tente abrir o aparelho nem soprar ar dentro da lente: isso pode empurrar poeira para dentro do módulo e piorar o defeito.</p>
      <h2>Como é a troca de câmera na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> testamos foco, estabilização, flash, câmera frontal e traseira e conferimos se o defeito está no módulo, no flexível ou na placa.</li>
        <li><strong>Orçamento sem compromisso:</strong> você sabe exatamente qual peça precisa ser trocada antes de autorizar o serviço.</li>
        <li><strong>Troca do módulo:</strong> a substituição é feita em bancada antiestática, com cuidado com os sensores e flexíveis ao redor da câmera.</li>
        <li><strong>Testes finais:</strong> conferimos foto, vídeo, foco, zoom e flash antes da entrega do aparelho.</li>
      </ol>
      <p>Nem todo defeito de câmera exige troca do módulo completo: em alguns casos o problema está no vidro da lente ou na conexão. É o diagnóstico que define o reparo certo para o seu aparelho, sem trocar peça à toa.</p>
      <h2>Trocar a câmera apaga fotos e dados?</h2>
      <p>Não. A troca do módulo de câmera não apaga fotos, arquivos ou aplicativos. Mesmo assim, manter o backup em dia é sempre recomendado antes de qualquer manutenção.</p>
      <h2>Onde trocar a câmera do celular em Curitiba?</h2>
      <p>Leve o aparelho em uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende do modelo do aparelho e do módulo de câmera necessário, e é confirmado após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "Por que a câmera do meu celular ficou embaçada de repente?", a: "As causas mais comuns são sujeira ou umidade dentro da lente, dano após queda e desgaste do módulo. Se limpar a lente por fora não resolver, é caso de diagnóstico técnico." },
      { q: "Câmera tremendo ou vibrando tem conserto?", a: "Na maioria dos casos, sim. A vibração costuma ser defeito no estabilizador óptico do módulo, geralmente após queda. O diagnóstico gratuito confirma se a troca do módulo resolve." },
      { q: "Manchas escuras nas fotos são defeito da câmera?", a: "Podem ser poeira ou fungo dentro da lente. Quando a mancha aparece sempre no mesmo lugar da foto, o problema está no módulo da câmera e não na tela." },
      { q: "A troca de câmera apaga minhas fotos?", a: "Não. O serviço não apaga fotos, arquivos ou aplicativos. Mantenha o backup em dia, como em qualquer manutenção." },
      { q: "Quanto custa trocar a câmera do celular?", a: "Depende do modelo do aparelho e do módulo necessário. Na SUNCELL, o diagnóstico e o orçamento são gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "celular-nao-liga-o-que-fazer-curitiba",
    titulo: "Celular Não Liga: O Que Fazer e Como é o Diagnóstico em Curitiba",
    resumo: "Seu celular apagou e não liga de jeito nenhum? Veja o que testar com segurança, o que não fazer e como a SUNCELL diagnostica bateria, tela e placa em Curitiba.",
    categoria: "Guia de Emergência",
    data: "2026-12-15",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/celular-nao-liga-o-que-fazer-curitiba.svg",
    tags: ["Celular Não Liga", "Diagnóstico", "Reparo de Placa", "Bateria", "Curitiba"],
    conteudoHtml: `
      <h2>Celular que não liga: as causas mais comuns</h2>
      <p>Quando o celular apaga e não responde ao botão de ligar, as causas mais frequentes são: bateria totalmente descarregada ou desgastada, defeito no conector de carga, tela quebrada (o aparelho até liga, mas não mostra imagem), falha de software e, nos casos mais sérios, defeito na placa lógica, muitas vezes depois de queda ou contato com água.</p>
      <p>Identificar a causa certa é o que separa um reparo simples de uma troca de peça desnecessária. Por isso, antes de qualquer orçamento, o aparelho precisa passar por diagnóstico.</p>
      <h2>O que testar em casa, com segurança</h2>
      <ul>
        <li><strong>Deixe carregando por um tempo</strong> com carregador e cabo de qualidade, e observe se aparece o ícone de bateria ou algum sinal de vida.</li>
        <li><strong>Teste outro cabo e outra fonte:</strong> acessório defeituoso é uma causa comum de celular que parece morto.</li>
        <li><strong>Force a reinicialização</strong> com a combinação de botões do seu modelo, conforme o manual do fabricante.</li>
        <li><strong>Observe sinais:</strong> vibração ao ligar, som de notificação ou luz de LED indicam que o aparelho liga e o problema pode ser a tela.</li>
      </ul>
      <p>Evite deixar o aparelho carregando por horas se ele esquentar, se a bateria estiver estufada ou se houve contato com água. Nesses casos, desligue o carregador e leve para avaliação: insistir pode agravar o defeito na placa.</p>
      <h2>Como é o diagnóstico na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> medimos o consumo do aparelho na fonte de bancada para saber se ele recebe energia e onde o circuito para.</li>
        <li><strong>Teste de bateria, conector e tela:</strong> descartamos primeiro as causas simples, na ordem certa.</li>
        <li><strong>Inspeção da placa com microscópio:</strong> procuramos oxidação, curto e componentes danificados.</li>
        <li><strong>Orçamento sem compromisso:</strong> você recebe o diagnóstico completo e só autoriza o reparo se fizer sentido para você.</li>
        <li><strong>Reparo e testes:</strong> após o serviço, testamos ligação, carregamento, tela, áudio e funcionamento geral antes da entrega.</li>
      </ol>
      <p>Nenhuma assistência séria promete recuperar um aparelho que não liga antes do diagnóstico: o que define a viabilidade é a causa encontrada, seja bateria, tela ou placa. Na SUNCELL, o laboratório de microssoldagem permite reparar defeitos de placa que muitas lojas condenam sem analisar.</p>
      <h2>E os meus dados?</h2>
      <p>O objetivo do reparo é recuperar o aparelho mantendo fotos, arquivos e aplicativos. Ainda assim, nenhum reparo pode ser garantido antes do diagnóstico, e manter backup em dia continua sendo a melhor proteção.</p>
      <h2>Onde levar celular que não liga em Curitiba?</h2>
      <p>Traga o aparelho para uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O valor exato depende da causa encontrada no diagnóstico, e é confirmado na loja antes de qualquer serviço. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "Celular não liga nem carregando. O que pode ser?", a: "Pode ser bateria desgastada, conector de carga com defeito, tela quebrada ou defeito na placa. O diagnóstico com fonte de bancada identifica onde o circuito para." },
      { q: "O celular vibra, mas a tela continua preta. É a tela?", a: "É um sinal forte de que o aparelho liga e o problema está na tela ou no flexível dela. O diagnóstico confirma antes de qualquer troca." },
      { q: "Deixar carregando a noite toda resolve?", a: "Só se for apenas bateria zerada. Se o aparelho esquenta, está estufado ou molhou, não insista no carregador e leve para avaliação." },
      { q: "Celular que não liga tem conserto ou perdi o aparelho?", a: "Na maioria dos casos tem conserto, seja bateria, conector, tela ou reparo de placa. A viabilidade só pode ser confirmada após o diagnóstico gratuito." },
      { q: "Quanto custa o diagnóstico?", a: "Na SUNCELL, o diagnóstico e o orçamento são 100% gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "face-id-iphone-nao-reconhece-curitiba",
    titulo: "Face ID Não Reconhece o Rosto? Causas e Conserto em Curitiba",
    resumo: "O Face ID do iPhone parou de reconhecer seu rosto ou mostra erro ao configurar? Entenda as causas mais comuns, o que testar antes e como a SUNCELL diagnostica o módulo TrueDepth em Curitiba.",
    categoria: "Guia Tecnológico",
    data: "2026-12-11",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/face-id-iphone-nao-reconhece-curitiba.svg",
    tags: ["Face ID", "iPhone", "TrueDepth", "Curitiba", "Desbloqueio Facial"],
    conteudoHtml: `
      <h2>Como o Face ID funciona — e por que ele para de reconhecer</h2>
      <p>O Face ID usa o módulo TrueDepth, um conjunto de sensores na parte frontal do iPhone: câmera infravermelha, projetor de pontos, iluminador e câmera frontal. Quando qualquer um desses componentes falha, o iPhone pode deixar de reconhecer o rosto, pedir a senha com frequência ou mostrar a mensagem de que não é possível ativar o Face ID.</p>
      <p>As causas mais comuns que vemos na bancada são: queda ou pancada na região frontal, umidade ou oxidação nos conectores, película ou capinha cobrindo os sensores, sujeira sobre o módulo e, em alguns casos, falha eletrônica após troca de tela mal executada.</p>
      <h2>O que testar antes de levar para a assistência</h2>
      <ul>
        <li><strong>Limpe a região frontal:</strong> poeira, gordura e resíduos sobre os sensores atrapalham a leitura.</li>
        <li><strong>Retire película e capinha:</strong> acessórios que cobrem o entalhe ou a Ilha Dinâmica podem bloquear o projetor de pontos.</li>
        <li><strong>Confira se o rosto está descoberto:</strong> óculos de sol com lente polarizada, máscara e chapéu podem interferir, dependendo do modelo.</li>
        <li><strong>Reinicie o iPhone e atualize o iOS:</strong> falhas de software também podem travar o reconhecimento.</li>
        <li><strong>Recadastre o rosto:</strong> em Ajustes, apague o cadastro e configure o Face ID novamente, em ambiente bem iluminado.</li>
      </ul>
      <p>Se mesmo assim o erro continuar — principalmente se apareceu depois de uma queda ou contato com água — o problema tende a ser físico e precisa de diagnóstico técnico. Evite insistir em recadastros repetidos: eles não corrigem sensor danificado.</p>
      <h2>Como é o diagnóstico do Face ID na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> testamos câmera frontal, sensores e o comportamento do sistema ao tentar configurar o Face ID.</li>
        <li><strong>Inspeção do módulo TrueDepth:</strong> com microscópio e ferramentas de bancada, conferimos conectores, flexíveis e sinais de oxidação ou dano por impacto.</li>
        <li><strong>Orçamento sem compromisso:</strong> você sabe exatamente o que precisa ser reparado antes de autorizar qualquer serviço.</li>
        <li><strong>Reparo e testes:</strong> após o reparo, testamos desbloqueio, cadastro de rosto e funcionamento geral antes da entrega.</li>
      </ol>
      <p>Nem todo defeito de Face ID tem a mesma solução: em alguns casos basta corrigir conexão ou oxidação; em outros, o módulo precisa de reparo especializado. Por isso não prometemos resultado antes do diagnóstico — o estado real do aparelho é que define o caminho.</p>
      <h2>Face ID quebrado apaga os dados do iPhone?</h2>
      <p>Não. O diagnóstico e o reparo do Face ID não apagam fotos, arquivos ou aplicativos. Mesmo assim, mantenha o backup em dia, como em qualquer manutenção, e lembre a sua senha do iPhone: ela será necessária para testar o desbloqueio.</p>
      <h2>Onde consertar o Face ID em Curitiba?</h2>
      <p>Leve o seu iPhone em uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O prazo e o valor exatos dependem do modelo do iPhone e do defeito encontrado, e são confirmados após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "Por que o Face ID parou de reconhecer meu rosto de repente?", a: "As causas mais comuns são queda ou pancada na parte frontal, umidade nos conectores, película ou capinha cobrindo os sensores e sujeira sobre o módulo TrueDepth. Se os testes básicos não resolverem, é caso de diagnóstico técnico." },
      { q: "Aparece 'Não é possível ativar o Face ID'. Tem conserto?", a: "Muitas vezes, sim. Essa mensagem indica falha em algum componente do módulo TrueDepth ou nos conectores. O diagnóstico gratuito identifica se é conexão, oxidação ou dano no módulo antes de qualquer orçamento." },
      { q: "Trocar a tela pode quebrar o Face ID?", a: "Pode, se a troca for feita sem cuidado com os flexíveis e sensores frontais. Por isso, em qualquer troca de tela, os sensores devem ser preservados e testados na entrega." },
      { q: "O reparo do Face ID apaga meus dados?", a: "Não. O serviço não apaga fotos, arquivos ou aplicativos. Mantenha o backup em dia e lembre a senha do iPhone para os testes de desbloqueio." },
      { q: "Quanto custa e quanto tempo demora?", a: "Depende do modelo do iPhone e do defeito encontrado. Na SUNCELL, o diagnóstico e o orçamento são gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "celular-esquentando-desligando-sozinho-curitiba",
    titulo: "Celular Esquentando e Desligando Sozinho: Causas e Reparo de Placa em Curitiba",
    resumo: "Seu celular esquenta sem usar, desliga sozinho ou reinicia do nada? Entenda quando é bateria, quando é defeito na placa e como a SUNCELL diagnostica com laboratório de microssoldagem em Curitiba.",
    categoria: "Guia de Emergência",
    data: "2026-12-11",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/celular-esquentando-desligando-sozinho-curitiba.svg",
    tags: ["Celular Esquentando", "Desligando Sozinho", "Reparo de Placa", "Curitiba", "Microssoldagem"],
    conteudoHtml: `
      <h2>Celular esquentando é normal até que ponto?</h2>
      <p>É normal o celular aquecer um pouco durante jogos, gravação de vídeo, carregamento rápido ou uso do GPS. O sinal de alerta é outro: o aparelho esquenta parado no bolso, fica quente em tarefas simples, desliga sozinho, reinicia do nada ou a bateria acaba em poucas horas mesmo sem uso.</p>
      <p>Esses sintomas indicam consumo anormal de energia. As causas mais comuns são bateria desgastada ou estufada, aplicativo ou sistema com problema, curto em algum componente da placa lógica ou dano causado por umidade e oxidação.</p>
      <h2>Sinais de que o problema pode ser na placa</h2>
      <ul>
        <li>Esquenta mesmo desligado ou em repouso, sem carregar;</li>
        <li>Desliga sozinho com bateria ainda carregada;</li>
        <li>Reinicia em sequência ou trava na tela da marca;</li>
        <li>Bateria descarrega muito rápido, mesmo após troca recente;</li>
        <li>O defeito começou depois de queda ou contato com água.</li>
      </ul>
      <p>Se a bateria estiver estufada — tela levantando ou traseira empurrada para fora — pare de usar e de carregar o aparelho e leve para avaliação: bateria estufada é risco e precisa de troca.</p>
      <h2>O que testar antes de levar para a assistência</h2>
      <ul>
        <li><strong>Reinicie o aparelho</strong> e atualize o sistema e os aplicativos;</li>
        <li><strong>Observe quais aplicativos</strong> consomem mais bateria nos ajustes do sistema;</li>
        <li><strong>Retire a capinha</strong> durante o carregamento e evite usar o celular carregando;</li>
        <li><strong>Use carregador e cabo de qualidade</strong> — acessório ruim também gera aquecimento.</li>
      </ul>
      <p>Se o aquecimento e os desligamentos continuarem, não insista: curto na placa tende a piorar com o tempo e pode danificar outros componentes, inclusive a bateria nova.</p>
      <h2>Como funciona o diagnóstico e o reparo de placa na SUNCELL</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> medimos o consumo do aparelho em repouso e em uso para confirmar se há fuga de corrente.</li>
        <li><strong>Teste de bateria e periféricos:</strong> descartamos primeiro as causas simples, como bateria desgastada e conectores.</li>
        <li><strong>Inspeção da placa com microscópio:</strong> procuramos oxidação, componentes aquecendo e trilhas danificadas.</li>
        <li><strong>Microssoldagem:</strong> quando o defeito é um componente da placa, o reparo é feito no nosso laboratório de microssoldagem, com bancadas antiestáticas.</li>
        <li><strong>Testes finais:</strong> conferimos consumo, temperatura, carregamento e funcionamento geral antes da entrega.</li>
      </ol>
      <p>Nenhuma assistência séria promete o resultado de um reparo de placa antes do diagnóstico: o que define a viabilidade é o componente atingido e o estado geral da placa. Na SUNCELL, você recebe o orçamento completo antes de autorizar qualquer serviço.</p>
      <h2>Onde consertar celular esquentando em Curitiba?</h2>
      <p>Traga o aparelho para uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O prazo e o valor exatos dependem do modelo e do defeito encontrado na placa ou na bateria, e são confirmados após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
        `,
    faqs: [
      { q: "Celular esquentando parado é defeito?", a: "Sim, é sinal de alerta. Aquecer um pouco em jogo ou carregamento é normal; esquentar em repouso indica consumo anormal, que pode ser bateria desgastada, curto em componente da placa ou oxidação." },
      { q: "Celular desligando sozinho pode ser só a bateria?", a: "Pode, principalmente se a bateria já tem anos de uso ou está estufada. Mas desligamentos com bateria carregada também acontecem por defeito na placa — o diagnóstico mede o consumo e separa uma causa da outra." },
      { q: "Trocar a bateria resolve o aquecimento?", a: "Resolve quando a causa é a bateria. Se houver curto na placa, a bateria nova também vai descarregar rápido e esquentar. Por isso o diagnóstico vem antes da troca." },
      { q: "Reparo de placa apaga meus dados?", a: "O objetivo do reparo é recuperar o aparelho mantendo os dados. Ainda assim, nenhum reparo de placa pode ser garantido antes do diagnóstico, e manter backup em dia é sempre recomendado." },
      { q: "Quanto custa o reparo de placa?", a: "Depende do modelo e do componente defeituoso. Na SUNCELL o diagnóstico e o orçamento são gratuitos e sem compromisso, e todos os serviços têm garantia real de 90 dias." }
    ]
  },
  {
    slug: "troca-vidro-traseiro-iphone-laser-curitiba",
    titulo: "Vidro Traseiro do iPhone Quebrado: Como Funciona a Troca a Laser em Curitiba",
    resumo: "O vidro traseiro do iPhone trincou? Entenda por que ele quebra, os riscos de continuar usando, como funciona a troca a laser sem abrir o aparelho e onde fazer na SUNCELL em Curitiba, com diagnóstico gratuito.",
    categoria: "Guia Tecnológico",
    data: "2026-12-08",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/troca-vidro-traseiro-iphone-laser-curitiba.svg",
    tags: ["Vidro Traseiro", "iPhone", "Troca a Laser", "Curitiba", "Tampa Traseira"],
    conteudoHtml: `
      <h2>Por que o vidro traseiro do iPhone quebra?</h2>
      <p>Desde o iPhone 8, a parte traseira do iPhone é de vidro para permitir o carregamento sem fio. Esse vidro é resistente, mas não é inquebrável: uma queda de quina, uma pancada na borda da câmera ou até a pressão no bolso da calça pode trincar a tampa traseira, mesmo com a tela da frente intacta.</p>
      <p>O problema é que, diferente da tela, o vidro traseiro é colado diretamente na carcaça com uma cola muito forte. Por isso, a troca exige técnica e equipamento adequados — não é um serviço para tentar em casa.</p>

      <h2>Quais são os riscos de continuar usando o iPhone com o vidro traseiro quebrado?</h2>
      <ul>
        <li><strong>Cortes nos dedos:</strong> os cacos e as bordas trincadas podem machucar a mão no uso diário.</li>
        <li><strong>Entrada de poeira e umidade:</strong> as trincas abrem caminho para sujeira e água chegarem aos componentes internos, incluindo a bobina de carregamento sem fio e a bateria.</li>
        <li><strong>Danos à câmera e ao carregamento sem fio:</strong> se a trinca atinge a região das lentes ou da bobina, o foco, o flash e a carga sem fio podem parar de funcionar.</li>
        <li><strong>Piora progressiva:</strong> com o tempo, as trincas se espalham e pedaços do vidro podem se soltar.</li>
      </ul>
      <p>Enquanto não troca, use uma capinha que cubra toda a traseira para proteger os dedos e evitar que os cacos se soltem.</p>

      <h2>Como funciona a troca do vidro traseiro a laser?</h2>
      <p>Na SUNCELL, utilizamos máquina de laser de fibra óptica para a remoção do vidro traseiro quebrado. O processo funciona assim:</p>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> conferimos se o dano é só no vidro ou se atingiu câmera, bobina de carga sem fio, bateria ou placa.</li>
        <li><strong>Laser na cola original:</strong> o laser aquece e enfraquece a cola que prende o vidro à carcaça, sem precisar forçar a tampa nem abrir o aparelho por dentro.</li>
        <li><strong>Remoção dos cacos:</strong> os fragmentos são retirados um a um, com cuidado para não danificar os componentes internos.</li>
        <li><strong>Limpeza e novo vidro:</strong> a superfície é limpa e o vidro traseiro novo é instalado com alinhamento e vedação adequados.</li>
        <li><strong>Testes finais:</strong> conferimos câmeras, flash, carregamento sem fio e o funcionamento geral antes da entrega.</li>
      </ol>
      <p>Esse método evita o desmonte completo do iPhone e preserva o alinhamento de fábrica da carcaça.</p>

      <h2>Troca de vidro traseiro apaga os dados do iPhone?</h2>
      <p>Não. A troca do vidro traseiro não mexe nos seus arquivos, fotos ou aplicativos. Mesmo assim, recomendamos manter o backup em dia, como em qualquer manutenção.</p>

      <h2>Onde trocar o vidro traseiro do iPhone em Curitiba?</h2>
      <p>Leve o seu iPhone em uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>O prazo e o valor exatos dependem do modelo do iPhone e do estado do aparelho, e são confirmados após o diagnóstico gratuito na loja. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
    `,
    faqs: [
      { q: "É possível trocar só o vidro traseiro do iPhone, sem trocar a carcaça toda?", a: "Sim. Com a máquina de laser de fibra óptica, removemos o vidro quebrado enfraquecendo a cola original e instalamos um vidro traseiro novo, mantendo o alinhamento de fábrica da carcaça." },
      { q: "O carregamento sem fio continua funcionando depois da troca?", a: "Sim. Testamos a bobina de carregamento sem fio, as câmeras e o flash antes da entrega. Se algum componente interno tiver sido danificado na queda, isso aparece no diagnóstico gratuito." },
      { q: "A troca do vidro traseiro apaga meus dados?", a: "Não. O serviço não mexe nos seus arquivos, fotos ou aplicativos. Mesmo assim, mantenha o backup em dia." },
      { q: "Quanto tempo demora e quanto custa?", a: "O prazo e o valor dependem do modelo do iPhone e são confirmados após o diagnóstico gratuito e sem compromisso em uma das nossas duas unidades em Curitiba." },
      { q: "A troca do vidro traseiro tem garantia?", a: "Sim. Todos os serviços da SUNCELL acompanham garantia real de 90 dias com termo." }
    ]
  },
  {
    slug: "desoxidacao-celular-molhado-curitiba",
    titulo: "Desoxidação de Celular Molhado em Curitiba: Como Funciona a Recuperação da Placa",
    resumo: "Celular caiu na água e não liga, ou ligou e parou depois? Entenda o que é a oxidação da placa, por que o arroz não resolve, como funciona a desoxidação profissional e onde fazer na SUNCELL em Curitiba.",
    categoria: "Guia de Emergência",
    data: "2026-12-08",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/desoxidacao-celular-molhado-curitiba.svg",
    tags: ["Celular Molhado", "Desoxidação", "Recuperação de Placa", "Curitiba", "Caiu na Água"],
    conteudoHtml: `
      <h2>O que acontece dentro do celular quando ele molha?</h2>
      <p>Quando a água entra no aparelho, ela atinge a placa lógica, os conectores e os componentes internos. Com a bateria conectada, a umidade provoca corrosão nas trilhas e nos contatos — é a chamada oxidação. Esse processo continua mesmo depois que o celular parece seco por fora, e é por isso que muitos aparelhos voltam a ligar no dia do acidente e param de funcionar dias depois.</p>
      <p>Quanto mais tempo o celular molhado fica sem tratamento, maior o dano à placa. Água de piscina, de mar ou com produtos químicos acelera ainda mais a corrosão.</p>

      <h2>Por que colocar no arroz não resolve?</h2>
      <p>O arroz pode absorver um pouco da umidade superficial, mas não remove a água que já entrou na placa nem interrompe a oxidação dos contatos internos. Enquanto o celular fica no arroz, a corrosão continua agindo. O mesmo vale para secador de cabelo, que ainda pode empurrar a umidade para dentro do aparelho e danificar componentes com o calor.</p>
      <p>Se o celular caiu na água, o correto é: desligar o aparelho, não conectar no carregador, não tentar ligar para testar e levar o quanto antes para a desoxidação profissional.</p>

      <h2>Como funciona a desoxidação profissional na SUNCELL?</h2>
      <ol>
        <li><strong>Diagnóstico gratuito:</strong> avaliamos o estado do aparelho e identificamos quais componentes foram atingidos pela umidade.</li>
        <li><strong>Abertura e inspeção da placa:</strong> o aparelho é aberto e a placa é inspecionada, inclusive com microscópio, para localizar pontos de oxidação.</li>
        <li><strong>Banho ultrassônico:</strong> a placa passa por limpeza em banho ultrassônico com solução adequada, que remove resíduos e oxidação dos contatos.</li>
        <li><strong>Secagem e testes elétricos:</strong> após a limpeza, testamos as tensões e o funcionamento dos circuitos antes de remontar.</li>
        <li><strong>Reparo complementar, se necessário:</strong> se algum componente foi danificado pela corrosão, você recebe o orçamento completo antes de autorizar qualquer troca de peça.</li>
      </ol>
      <p>Nenhuma assistência pode garantir a recuperação de um aparelho molhado antes do diagnóstico — o resultado depende do tempo de exposição à água e do dano já causado à placa. O que a desoxidação faz é interromper a corrosão e dar ao aparelho a melhor chance de voltar a funcionar e de preservar seus dados.</p>

      <h2>Sinais de que o celular molhado precisa de desoxidação</h2>
      <ul>
        <li>Não liga ou só liga conectado no carregador;</li>
        <li>Tela com manchas, linhas ou toque falhando;</li>
        <li>Alto-falante, microfone ou câmera pararam de funcionar;</li>
        <li>Carregamento intermitente ou aviso de umidade no conector;</li>
        <li>Aparelho esquentando ou descarregando muito rápido depois do contato com água.</li>
      </ul>

      <h2>Onde fazer desoxidação de celular em Curitiba?</h2>
      <p>Traga o aparelho o quanto antes para uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). O diagnóstico e o orçamento são 100% gratuitos e sem compromisso, todos os serviços têm garantia real de 90 dias e não é necessário agendamento. Ambas as unidades contam com estacionamento gratuito e segurança privada.</p>
      <p>Não tente carregar o celular molhado no caminho: conectar o carregador com umidade interna pode causar curto e piorar o dano à placa.</p>
    `,
    faqs: [
      { q: "Colocar o celular molhado no arroz funciona?", a: "Não. O arroz não remove a umidade interna da placa nem interrompe a oxidação. O correto é desligar o aparelho, não conectar no carregador e levar para a desoxidação profissional o quanto antes." },
      { q: "O celular voltou a ligar depois de molhar. Preciso mesmo assim levar para avaliação?", a: "Sim. A oxidação continua agindo por dentro mesmo com o aparelho funcionando, e é comum o celular parar dias depois. A desoxidação interrompe a corrosão antes que o dano aumente." },
      { q: "A desoxidação garante que o celular volta a funcionar?", a: "Nenhuma assistência pode garantir a recuperação antes do diagnóstico: o resultado depende do tempo de exposição à água e do dano à placa. Na SUNCELL o diagnóstico é gratuito e você só autoriza o serviço depois de saber o estado real do aparelho." },
      { q: "Meus dados e fotos podem ser recuperados?", a: "Em muitos casos, sim: se a placa voltar a funcionar após a desoxidação, os dados costumam estar preservados. O diagnóstico gratuito indica as chances reais no seu caso, sem promessas antes da avaliação." },
      { q: "Preciso agendar horário para levar o celular molhado?", a: "Não. Basta ir a uma de nossas duas unidades dentro do Mercado Goes, no Guaíra ou no Alto Boqueirão — não é necessário agendamento. Quanto antes, melhor para a placa." }
    ]
  },
  {
    slug: "celular-nao-carrega-conector-de-carga-curitiba",
    titulo: "Celular Não Carrega? Conector de Carga com Mau Contato — Causas e Solução em Curitiba",
    resumo: "Seu celular só carrega em uma posição ou não reconhece o carregador? Entenda os sinais de conector de carga com defeito, o que testar em casa e como a SUNCELL resolve com diagnóstico gratuito em Curitiba.",
    categoria: "Guia de Emergência",
    data: "2026-12-06",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "/assets/blog/celular-nao-carrega-conector-de-carga-curitiba.svg",
    tags: ["Conector de Carga", "Celular Não Carrega", "Curitiba", "iPhone", "Samsung"],
    conteudoHtml: `
      <h2>Sinais de que o conector de carga está com defeito</h2>
      <p>Quando o celular não carrega, o culpado nem sempre é a bateria ou o carregador. O conector de carga — a entrada onde você encaixa o cabo — é uma das peças que mais sofrem desgaste no dia a dia. Fique atento a estes sinais:</p>
      <ul>
        <li><strong>O celular só carrega em uma posição:</strong> você precisa "ajeitar" o cabo ou segurar o aparelho de um jeito específico para a carga começar.</li>
        <li><strong>Carregamento intermitente:</strong> o ícone de carregamento aparece e some sozinho, sem você tocar no cabo.</li>
        <li><strong>O aparelho não reconhece o carregador:</strong> nenhum cabo funciona, mesmo os que carregam outros celulares normalmente.</li>
        <li><strong>Folga na entrada:</strong> o plugue fica bambo dentro da porta USB-C ou Lightning.</li>
        <li><strong>Sujeira visível na porta:</strong> poeira e fiapos acumulados dentro do conector atrapalham o contato.</li>
      </ul>

      <h2>O que testar antes de levar o celular para o conserto</h2>
      <p>Antes de sair de casa, faça estes testes simples — eles ajudam a confirmar se o problema está no aparelho:</p>
      <ol>
        <li><strong>Teste outro cabo e outro carregador</strong> que você saiba que funcionam em outro celular.</li>
        <li><strong>Reinicie o aparelho</strong> e tente carregar novamente.</li>
        <li><strong>Confira se há sujeira aparente</strong> na entrada do carregador. Se houver fiapos, não use objetos de metal para retirar — leve o aparelho para uma avaliação.</li>
        <li><strong>Não force o cabo</strong> dentro da entrada: forçar pode entortar os pinos do conector e piorar o defeito.</li>
      </ol>

      <h2>O que nunca fazer quando o celular não carrega</h2>
      <ul>
        <li>Não use carregador com o fio danificado ou desencapado.</li>
        <li>Não tente abrir o aparelho em casa para "apertar" o conector.</li>
        <li>Não conecte o celular molhado no carregador.</li>
        <li>Não continue usando um cabo que esquenta ou cheira a queimado.</li>
      </ul>

      <h2>Conector, bateria ou placa: como a SUNCELL descobre?</h2>
      <p>Na SUNCELL Assistência Técnica, o diagnóstico é 100% gratuito e sem compromisso. Nossos técnicos testam as correntes elétricas, os barramentos de carga e as tensões da bateria antes de apresentar a solução ideal — assim você só troca o que realmente precisa, sem trocar peças desnecessárias.</p>
      <p>Se o defeito for só o conector, fazemos a substituição por um conector novo, com garantia de 90 dias. Se o problema for a bateria ou a placa, você recebe o orçamento completo antes de autorizar qualquer serviço.</p>

      <h2>Como é a troca do conector na SUNCELL em Curitiba</h2>
      <p>Leve o celular e o carregador que você costuma usar em uma de nossas duas unidades no Mercado Goes: no Guaíra ou no Alto Boqueirão. O atendimento é feito no mesmo dia na maioria dos casos, com pagamento em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>
      <p>Todas as unidades contam com estacionamento gratuito e segurança privada, e você acompanha a avaliação do seu aparelho com os nossos técnicos.</p>
    `,
    faqs: [
      { q: "Como sei se o problema é o conector ou o carregador?", a: "Teste outro cabo e outro carregador que você saiba que funcionam. Se o celular só carrega em uma posição ou não reconhece nenhum carregador, o defeito costuma estar no conector. Na SUNCELL o diagnóstico é gratuito e confirma na hora." },
      { q: "Trocar o conector de carga apaga meus dados?", a: "Não. A troca do conector não mexe nos seus arquivos, fotos ou aplicativos. Mesmo assim, recomendamos manter o backup em dia." },
      { q: "Quanto tempo demora a troca do conector?", a: "Na maioria dos modelos o serviço é feito no mesmo dia. O prazo exato é confirmado após o diagnóstico gratuito na loja." },
      { q: "A troca do conector tem garantia?", a: "Sim. Todos os serviços da SUNCELL acompanham garantia real de 90 dias com termo." },
      { q: "Preciso agendar horário para levar o celular?", a: "Não. Basta ir a uma de nossas duas unidades dentro do Mercado Goes, no Guaíra ou no Alto Boqueirão — não é necessário agendamento." }
    ]
  },
  {
    slug: "bateria-de-celular-viciada-quando-trocar-curitiba",
    titulo: "Bateria de Celular Viciada: Sinais, Duração e Quando Trocar em Curitiba",
    resumo: "Celular descarregando rápido, desligando com carga ou com a tampa levantada? Veja os sinais de bateria viciada, o que desgasta a bateria e quando vale a pena trocar na SUNCELL em Curitiba.",
    categoria: "Análise e Dicas",
    data: "2026-12-06",
    tempoLeitura: "6 min de leitura",
    autor: "Especialista em Baterias SUNCELL",
    imagem: "/assets/blog/bateria-de-celular-viciada-quando-trocar-curitiba.svg",
    tags: ["Bateria Viciada", "Troca de Bateria", "Curitiba", "iPhone", "Samsung"],
    conteudoHtml: `
      <h2>Sinais de que a bateria do celular está viciada</h2>
      <p>A bateria é um componente consumível: com o tempo e os ciclos de carga, ela perde capacidade. Estes são os sinais mais comuns de que chegou a hora de trocar:</p>
      <ul>
        <li><strong>Descarrega rápido:</strong> a carga some mesmo com pouco uso, e o celular não dura o dia todo como antes.</li>
        <li><strong>Desliga com carga:</strong> o aparelho apaga com 20% ou 30% de bateria restantes.</li>
        <li><strong>Tampa traseira levantada:</strong> a bateria inchou e está empurrando a tampa — sinal de que a troca é urgente.</li>
        <li><strong>Aparelho esquenta ao carregar:</strong> aquecimento fora do normal durante a carga pode indicar bateria degradada.</li>
        <li><strong>Saúde da bateria abaixo de 80%:</strong> no iPhone, o próprio sistema mostra a saúde máxima da bateria em Ajustes. Abaixo de 80%, a Apple considera a bateria degradada.</li>
      </ul>

      <h2>O que desgasta a bateria mais rápido?</h2>
      <ul>
        <li><strong>Calor excessivo:</strong> deixar o celular no sol ou dentro do carro quente acelera o desgaste.</li>
        <li><strong>Deixar descarregar até 0% com frequência:</strong> descargas completas repetidas encurtam a vida útil.</li>
        <li><strong>Carregadores de má qualidade:</strong> carregadores sem certificação podem fornecer tensão instável.</li>
        <li><strong>Uso intenso:</strong> jogos e vídeos por muitas horas ao dia completam mais ciclos de carga em menos tempo.</li>
      </ul>

      <h2>Quando vale a pena trocar a bateria em vez de trocar de celular?</h2>
      <p>Se o seu aparelho atende bem no dia a dia — câmera, aplicativos e velocidade estão bons — e o único problema é a autonomia, trocar a bateria devolve o celular para o uso normal por uma fração do valor de um aparelho novo. Com bateria nova e garantia de 90 dias, o celular volta a durar o dia todo.</p>
      <p>Vale a pena avaliar a troca quando o aparelho ainda recebe atualizações, não trava e a única reclamação é a bateria acabando rápido.</p>

      <h2>Como é a troca de bateria na SUNCELL em Curitiba</h2>
      <p>Na SUNCELL, o diagnóstico é 100% gratuito: testamos a saúde e as tensões da bateria antes de indicar a troca. Trabalhamos com baterias de alta duração para iPhone, Samsung, Xiaomi e Motorola, com garantia real de 90 dias.</p>
      <p>Para a maioria dos modelos, a troca fica pronta no mesmo dia, geralmente em 1 a 2 horas. O pagamento pode ser feito em dinheiro, Pix ou parcelado nos principais cartões de crédito.</p>

      <h2>Onde trocar a bateria do celular em Curitiba?</h2>
      <p>Leve o seu celular em uma de nossas duas unidades dentro do Mercado Goes: no Guaíra (Rua Maria Moscardi Fanini, 261) ou no Alto Boqueirão (R. Pastor Antônio Polito, 1805). Ambas contam com estacionamento gratuito e segurança privada, e não é necessário agendamento.</p>
    `,
    faqs: [
      { q: "Como sei que a bateria está viciada?", a: "Os sinais são: descarga rápida, desligamento com carga restante, tampa traseira levantada e aquecimento ao carregar. No iPhone, a saúde da bateria abaixo de 80% indica degradação. Na SUNCELL o diagnóstico é gratuito e confirma na hora." },
      { q: "A troca de bateria apaga meus dados ou fotos?", a: "Não. A troca de bateria não apaga arquivos, fotos ou aplicativos. Mesmo assim, mantenha o backup em dia." },
      { q: "Quanto tempo demora a troca da bateria?", a: "Para a maioria dos modelos, a troca fica pronta no mesmo dia, geralmente em 1 a 2 horas." },
      { q: "A bateria nova tem garantia?", a: "Sim. Todos os serviços da SUNCELL, incluindo a troca de bateria, acompanham garantia real de 90 dias com termo." },
      { q: "Bateria inchada é perigoso?", a: "Sim. Se a tampa traseira levantou ou a bateria inchou, pare de usar e de carregar o aparelho e leve para avaliação o quanto antes. Não tente furar, apertar ou abrir a bateria." }
    ]
  },
  {
    slug: "quanto-custa-trocar-tela-de-celular-curitiba",
    titulo: "Quanto Custa Trocar a Tela de Celular em Curitiba? Guia Atualizado 2025/2026",
    resumo: "Descubra os valores médios para troca de tela de iPhone, Samsung, Xiaomi e Motorola nas assistências técnicas de Curitiba. Saiba a diferença entre tela original, OLED e paralela.",
    categoria: "Preços e Orçamentos",
    data: "2026-02-15",
    tempoLeitura: "6 min de leitura",
    autor: "Equipe Técnica SUNCELL",
    imagem: "https://img.suncellassistencia.com.br/assistencia-tecnica-curitiba-cwb-parana-brasil.webp",
    tags: ["Troca de Tela", "Preço Conserto", "Curitiba", "iPhone", "Samsung"],
    conteudoHtml: `
      <h2>Tabela de Preços Médios para Troca de Tela em Curitiba</h2>
      <p>Uma das dúvidas mais comuns de quem trinca ou quebra o celular em Curitiba é: <strong>quanto custa trocar a tela do meu aparelho?</strong> O valor varia conforme a marca, modelo e tipo de tecnologia do display (LCD, Incell, OLED, AMOLED de 120Hz).</p>
      
      <p>Na SUNCELL Assistência Técnica (unidades Guaíra e Alto Boqueirão), oferecemos diagnóstico 100% gratuito na hora para testar se apenas o vidro trincou ou se o display foi danificado.</p>

      <h3>Estimativa de Valores por Marca (Mão de obra + Peça + Garantia)</h3>
      <ul>
        <li><strong>iPhone Linha 8 ao 11:</strong> R$ 180 a R$ 380</li>
        <li><strong>iPhone Linha 12, 13 e 14:</strong> R$ 380 a R$ 850</li>
        <li><strong>iPhone Linha 15 e 16 / Pro Max:</strong> Sob consulta no WhatsApp</li>
        <li><strong>Samsung Linha Galaxy A (A10 a A54):</strong> R$ 160 a R$ 390</li>
        <li><strong>Samsung Linha Galaxy S (S20, S21, S22, S23, S24 AMOLED):</strong> R$ 450 a R$ 1.100</li>
        <li><strong>Xiaomi Redmi e Poco (Poco X3, X5, Redmi Note 11/12/13):</strong> R$ 180 a R$ 420</li>
        <li><strong>Motorola Moto G (G20, G30, G52, G84):</strong> R$ 160 a R$ 350</li>
      </ul>

      <h2>Vidro Trincado vs Display Quebrado: Como Economizar até 50%?</h2>
      <p>Se a sua tela trincou o vidro por fora, mas a imagem está límpida (sem manchas pretas ou linhas coloridas) e o toque responde perfeitamente em toda a extensão da tela, <strong>você não precisa trocar a tela inteira!</strong> É possível realizar o procedimento de <em>Troca de Vidro Laminado</em>.</p>
      <p>Com esse processo técnico, nós removemos apenas o vidro quebrado em máquina de vácuo e colamos um novo vidro laminado com cola OCA. Isso mantém o seu display original de fábrica e custa até metade do preço de uma tela inteira nova!</p>

      <h2>Onde trocar a tela com garantia em Curitiba?</h2>
      <p>Visite a SUNCELL no Mercado Goes do Guaíra ou no Mercado Goes do Alto Boqueirão. Ambas as lojas possuem estacionamento gratuito e segurança privada para sua comodidade. A troca é feita no mesmo dia em menos de 1 hora!</p>
    `,
    faqs: [
      { q: "O orçamento é gratuito?", a: "Sim, na SUNCELL o orçamento é 100% gratuito e sem compromisso." },
      { q: "A troca de tela demora quanto tempo?", a: "Para a maioria dos modelos, a substituição fica pronta em cerca de 45 minutos." }
    ]
  },
  {
    slug: "celular-caiu-na-agua-o-que-fazer-urgente",
    titulo: "Celular Caiu na Água: O Que Fazer Urgente para Salvar o Aparelho?",
    resumo: "Passo a passo emergencial do que fazer (e o que NUNCA fazer) quando o smartphone cai no vaso, piscina, mar ou toma chuva em Curitiba.",
    categoria: "Guia de Emergência",
    data: "2026-02-10",
    tempoLeitura: "5 min de leitura",
    autor: "Eng. de Hardware SUNCELL",
    imagem: "https://img.suncellassistencia.com.br/loja-suncell.webp",
    tags: ["Celular Molhado", "Desoxidação", "Emergência", "Placa Mãe"],
    conteudoHtml: `
      <h2>Ações Imediatas ao Deixar o Celular Molhar</h2>
      <ol>
        <li><strong>Desligue o aparelho IMEDIATAMENTE:</strong> Não tente mexer na tela nem testar botões. A energia da bateria em contato com a água causa curto-circuito na placa-mãe.</li>
        <li><strong>NÃO conecte o carregador:</strong> Ligar na tomada com umidade interna queima chips essenciais como o CI de carga e o processador.</li>
        <li><strong>Remova a capinha e a gaveta do chip:</strong> Deixe as entradas de ar livres. Seque apenas a parte externa com uma toalha macia.</li>
        <li><strong>Evite o truque do arroz:</strong> O arroz gera poeira de amido que entra nos conectores e não consegue remover a água acumulada sob as blindagens metálicas da placa.</li>
      </ol>

      <h2>Por que a Desoxidação Química é Fundamental?</h2>
      <p>A água mineral ou salgada contém sais que corroem os minúsculos componentes de cobre e ouro da placa de circuitos em poucas horas. Apenas um banho ultrassônico em câmara química com álcool isopropílico 99,8% e solventes especiais consegue remover totalmente os resíduos minerais antes que a corrosão seja irreversível.</p>

      <p>Se o seu celular molhou em Curitiba, traga urgentemente para a SUNCELL no Guaíra ou Alto Boqueirão. Nossa equipe realiza a desoxidação preventiva imediata para salvar o seu smartphone e todas as suas fotos!</p>
    `,
    faqs: [
      { q: "Arroz tira a água de dentro do celular?", a: "Não. O arroz absorve apenas umidade superficial e deixa resíduos de amido que pioram os curtos." },
      { q: "Qual a taxa de sucesso da desoxidação?", a: "Se trazido rapidamente (em até 24h), a taxa de recuperação supera 85%." }
    ]
  },
  {
    slug: "vale-a-pena-consertar-iphone-antigo",
    titulo: "Vale a Pena Consertar um iPhone Antigo (iPhone 8, 11, 12, 13) em 2026?",
    resumo: "Análise custo-benefício completa sobre quando vale a pena trocar a tela ou bateria de um iPhone em vez de comprar um modelo novo.",
    categoria: "Análise e Dicas",
    data: "2026-02-05",
    tempoLeitura: "7 min de leitura",
    autor: "Especialista Apple SUNCELL",
    imagem: "https://img.suncellassistencia.com.br/loja-suncell-alto-boqueirao-assistencia-tecnica-celulares-curitiba-bairro-altoboqueirao-pt.webp",
    tags: ["iPhone", "Vale a Pena", "Troca Bateria", "Custo Benefício"],
    conteudoHtml: `
      <h2>Comparativo de Custos: Consertar vs Comprar Novo</h2>
      <p>Com os preços elevados dos lançamentos da Apple no Brasil, reparar o seu iPhone atual continua sendo uma das decisões financeiras mais inteligentes em 2026.</p>

      <h3>Quando VALE A PENA consertar seu iPhone:</h3>
      <ul>
        <li><strong>Bateria Viciada:</strong> Se o seu iPhone 11, 12 ou 13 está com a bateria abaixo de 80% de saúde, trocá-la por uma nova restaura a velocidade do aparelho e faz a carga durar o dia todo. O custo é menos de 10% do valor de um aparelho novo!</li>
        <li><strong>Tela Trincada:</strong> Uma tela nova devolve o aspecto de zero km ao seu iPhone por uma fração do preço de troca de aparelho.</li>
        <li><strong>Traseira Quebrada:</strong> Com a nossa máquina a laser para troca de vidro traseiro, seu iPhone fica com acabamento de fábrica sem necessidade de desmontagem pesada.</li>
      </ul>

      <h2>Qual a garantia oferecida pela SUNCELL?</h2>
      <p>Na SUNCELL Assistência Técnica fornecemos garantia de 90 dias em todos os componentes e nota fiscal. Faça seu orçamento gratuito conosco via WhatsApp!</p>
    `,
    faqs: [
      { q: "Consertar a tela perde a função True Tone?", a: "Não, gravamos o código serial da tela original na nova tela usando programadora própria." }
    ]
  },
  {
    slug: "notebook-lento-vale-a-pena-colocar-ssd-nvme",
    titulo: "Notebook Lento em Curitiba? Vale a Pena Colocar SSD NVMe e Aumentar RAM?",
    resumo: "Aprenda como ressuscitar seu notebook Dell, Lenovo, Acer ou HP com um upgrade de SSD. Aumento de velocidade de até 10x sem gastar muito.",
    categoria: "Informática e Notebooks",
    data: "2026-01-28",
    tempoLeitura: "5 min de leitura",
    autor: "Especialista em Hardware SUNCELL",
    imagem: "https://img.suncellassistencia.com.br/assistencia-tecnica-curitiba-cwb-parana-brasil.webp",
    tags: ["Notebook", "SSD NVMe", "Upgrade", "Memória RAM", "Curitiba"],
    conteudoHtml: `
      <h2>Por que o HD Mecânico deixa seu Notebook Lento?</h2>
      <p>Os HDs tradicionais possuem agulhas e discos magnéticos que leem dados a cerca de 80 MB/s a 100 MB/s. Os sistemas modernos como o Windows 11 realizam milhares de leituras simultâneas, fazendo o HD trabalhar em 100% de uso na gerenciador de tarefas.</p>

      <h2>O Milagre do SSD NVMe</h2>
      <p>Um SSD M.2 NVMe atinge velocidades de leitura entre 2.500 MB/s e 7.000 MB/s (até 70 vezes mais rápido que um HD comum!). Ao instalar um SSD no seu notebook em Curitiba:</p>
      <ul>
        <li>O Windows liga em menos de 10 segundos.</li>
        <li>Programas e navegadores abrem instantaneamente ao clicar.</li>
        <li>Adeus travamentos na digitação ou vídeos travados.</li>
      </ul>

      <h2>Traga seu Notebook na SUNCELL Guaíra ou Alto Boqueirão</h2>
      <p>Realizamos a instalação do SSD, clone ou formatação limpa do Windows com backup de todos os seus arquivos pessoais no mesmo dia!</p>
    `,
    faqs: [
      { q: "Eu perco meus arquivos ao colocar SSD?", a: "Não! Nós realizamos o backup completo ou a clonagem do seu HD antigo para o SSD." }
    ]
  },
  {
    slug: "diferenca-entre-tela-oled-amoled-lcd-incell",
    titulo: "Diferença Entre Tela OLED, AMOLED, Incell e LCD: Qual Escolher no Conserto?",
    resumo: "Entenda as tecnologias de display para smartphones. Saiba qual tipo de tela oferece o melhor equilíbrio entre brilho, consumo de bateria e preço.",
    categoria: "Guia Tecnológico",
    data: "2026-01-20",
    tempoLeitura: "6 min de leitura",
    autor: "Especialista em Displays SUNCELL",
    imagem: "https://img.suncellassistencia.com.br/loja-suncell.webp",
    tags: ["Telas", "OLED", "AMOLED", "Incell", "LCD", "Curitiba"],
    conteudoHtml: `
      <h2>Guia Completo de Tecnologias de Tela para Celulares</h2>
      <p>Na hora de trocar a tela do seu celular em Curitiba, é comum ouvir termos como OLED, AMOLED, Incell e Primeira Linha. Entenda as características de cada uma:</p>

      <h3>1. Tela AMOLED / Super AMOLED (Padrão Samsung e iPhones modernos)</h3>
      <p>Cada pixel emite sua própria luz. Oferece pretos perfeitos (contraste infinito), cores extremamente vibrantes, menor consumo de bateria e suporte a leitor de digital sob a tela.</p>

      <h3>2. Tela OLED Premium</h3>
      <p>Excelente fidelidade de cores e brilho intenso sob luz solar. Utilizada em modelos topo de linha com ótimo ângulo de visão.</p>

      <h3>3. Tela Incell / LCD de Primeira Linha</h3>
      <p>Opção mais econômica com excelente sensibilidade ao toque e brilho agradável. Ideal para quem deseja economizar no conserto sem perder funcionalidade.</p>

      <h2>Transparência e Honestidade na SUNCELL</h2>
      <p>Na SUNCELL mostramos e explicamos detalhadamente as opções disponíveis para o seu modelo antes do conserto. Você escolhe a tela que cabe perfeitamente no seu bolso!</p>
    `,
    faqs: [
      { q: "Qual a melhor tela para celular Xiaomi e Motorola?", a: "Para modelos com tela AMOLED de fábrica, recomendamos a troca por AMOLED ou OLED para preservar o brilho e a bateria." }
    ]
  }
];

export function findBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug);
}
