// Dados oficiais extraídos de Malditos Goblins 3ª Edição (Tiago Junges - Coisinha Verde)

export const NOMES_TABELA = [
  // Coluna 1
  { nome: 'Plaft', col: 1, row: 1 },
  { nome: 'Glub', col: 1, row: 2 },
  { nome: 'Crash', col: 1, row: 3 },
  { nome: 'Spray', col: 1, row: 4 },
  { nome: 'Bing', col: 1, row: 5 },
  // Coluna 2
  { nome: 'Plin', col: 2, row: 1 },
  { nome: 'Tim', col: 2, row: 2 },
  { nome: 'Zzzz', col: 2, row: 3 },
  { nome: 'Cringe', col: 2, row: 4 },
  { nome: 'Riso', col: 2, row: 5 },
  // Coluna 3
  { nome: 'Tik', col: 3, row: 1 },
  { nome: 'Ranço', col: 3, row: 2 },
  { nome: 'Sussa', col: 3, row: 3 },
  { nome: 'Sopa', col: 3, row: 4 },
  { nome: 'Slash', col: 3, row: 5 },
  // Coluna 4
  { nome: 'Tok', col: 4, row: 1 },
  { nome: 'Vrum', col: 4, row: 2 },
  { nome: 'Bibi', col: 4, row: 3 },
  { nome: 'Ovo', col: 4, row: 4 },
  { nome: 'Coff', col: 4, row: 5 },
  // Coluna 5
  { nome: 'Bash', col: 5, row: 1 },
  { nome: 'Yhaa', col: 5, row: 2 },
  { nome: 'Boom', col: 5, row: 3 },
  { nome: 'Ban', col: 5, row: 4 },
  { nome: 'Ugh', col: 5, row: 5 },
  // Coluna 6
  { nome: 'Cricri', col: 6, row: 1 },
  { nome: 'Aiaiai', col: 6, row: 2 },
  { nome: 'Bum', col: 6, row: 3 },
  { nome: 'Nhack', col: 6, row: 4 },
  { nome: 'Sniff', col: 6, row: 5 },
];

export const NOMES_UNICOS = [
  'Plaft', 'Plin', 'Tik', 'Tok', 'Bash', 'Cricri',
  'Glub', 'Tim', 'Ranço', 'Vrum', 'Yhaa', 'Aiaiai',
  'Crash', 'Zzzz', 'Sussa', 'Bibi', 'Boom', 'Bum',
  'Spray', 'Cringe', 'Sopa', 'Ovo', 'Ban', 'Nhack',
  'Bing', 'Riso', 'Slash', 'Coff', 'Ugh', 'Sniff',
  '[Última coisa que comeu]', '[Inverta seu nome]'
];

export const EQUIPAMENTOS_DETALHES = {
  // Armas
  'Espada': { tipo: 'Arma', uso: 'Uma mão', ataque: 'Corporal', bonus: '+2d', especial: 'Nenhum' },
  'Machadinha': { tipo: 'Arma', uso: 'Uma mão', ataque: 'Corporal', bonus: '+2d', especial: 'Arremesso (pode ser arremessada como arma de distância)' },
  'Machadão': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Corporal', bonus: '+3d', especial: 'Nenhum' },
  'Adaga': { tipo: 'Arma', uso: 'Uma mão', ataque: 'Corporal', bonus: '+1d', especial: 'Arremesso (pode ser arremessada como arma de distância)' },
  'Arco de Caça': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Distância', bonus: '+2d', especial: 'Munição [10] (limite de 10 ataques até conseguir mais flechas)' },
  'Pistola': { tipo: 'Arma', uso: 'Uma mão', ataque: 'Distância', bonus: '+2d', especial: 'Recarga (gasta 1 turno recarregando); Munição [5]' },
  'Bacamarte': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Distância', bonus: '+3d', especial: 'Recarga (gasta 1 turno recarregando); Munição [2]' },
  'Rapieira': { tipo: 'Arma', uso: 'Uma mão', ataque: 'Corporal', bonus: '+2d', especial: 'Nenhum' },
  'Lança': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Corporal', bonus: '+3d', especial: 'Nenhum' },
  'Espadona': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Corporal', bonus: '+3d', especial: 'Nenhum' },
  'Cajado': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Corporal', bonus: '+1d', especial: 'Condutor Mágico (permite conjurar magias através deste item)' },
  'Varinha': { tipo: 'Arma', uso: 'Uma mão', ataque: 'Corporal', bonus: '+0d', especial: 'Condutor Mágico (permite conjurar magias através deste item)' },
  'Vassoura': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Corporal', bonus: '+1d', especial: 'Condutor Mágico (permite conjurar magias através deste item)' },
  'Clava': { tipo: 'Arma', uso: 'Uma mão', ataque: 'Corporal', bonus: '+1d', especial: 'Nenhum' },
  'Espada de Madeira': { tipo: 'Arma', uso: 'Uma mão', ataque: 'Corporal', bonus: '+0d', especial: 'Nenhum' },
  'Estilingue': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Distância', bonus: '+0d', especial: 'Recarga' },
  'Faca': { tipo: 'Arma', uso: 'Uma mão', ataque: 'Corporal', bonus: '+1d', especial: 'Nenhum' },
  'Forcado': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Corporal', bonus: '+2d', especial: 'Nenhum' },
  'Gadanha': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Corporal', bonus: '+3d', especial: 'Nenhum' },
  'Martelão': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Corporal', bonus: '+3d', especial: 'Nenhum' },
  'Besta': { tipo: 'Arma', uso: 'Duas mãos', ataque: 'Distância', bonus: '+3d', especial: 'Recarga; Munição [6]' },

  // Proteções
  'Escudo': { tipo: 'Proteção', uso: 'Uma mão', durabilidade: 2, especial: 'Bloqueio: cada 1 ferimento tomado reduz 1 de Durabilidade.' },
  'Broquel': { tipo: 'Proteção', uso: 'Uma mão', durabilidade: 1, especial: 'Bloqueio: reduz 1 ferimento antes de quebrar.' },
  'Chapéu': { tipo: 'Proteção', uso: 'Cabeça', durabilidade: 0, especial: 'Sorte: se estiver na cabeça, você pode destruir este item ao receber um ataque à distância e ignorar todo o dano.' },
  'Elmo': { tipo: 'Proteção', uso: 'Cabeça', durabilidade: 2, especial: 'Bloqueio: cada 1 ferimento tomado reduz 1 de Durabilidade.' },
  'Cachecol': { tipo: 'Proteção', uso: 'Pescoço', durabilidade: 0, especial: 'Arcano: quem estiver vestindo pode rolar 1 dado a mais em testes para conjurar magias.' },
  'Cota de Malha': { tipo: 'Proteção', uso: 'Tronco', durabilidade: 2, especial: 'Bloqueio: durabilidade 2.' },
  'Peitoral': { tipo: 'Proteção', uso: 'Tronco', durabilidade: 3, especial: 'Bloqueio: durabilidade 3.' },
  'Panela': { tipo: 'Proteção', uso: 'Cabeça', durabilidade: 1, especial: 'Bloqueio: durabilidade 1.' },
  'Penico': { tipo: 'Proteção', uso: 'Cabeça', durabilidade: 1, especial: 'Sorte: pode destruir ao receber ataque à distância para ignorar todo o dano.' },
  'Tampa de Panela': { tipo: 'Proteção', uso: 'Uma mão', durabilidade: 1, especial: 'Bloqueio: durabilidade 1.' },

  // Equipamentos Gerais
  'Barril de Pólvora': { tipo: 'Equipamento', uso: 'Carregável', especial: 'Se aceso, explode causando 4 ferimentos a todos em volta e 2 ferimentos a até 5m. Pode recarregar até 3 armas de fogo.' },
  'Galinha Explosiva': { tipo: 'Equipamento', uso: 'Arremesso/Chão', especial: 'Você pode arremessá-la ou deixá-la andando. Explode em dois turnos causando 3 ferimentos a todos em sua volta.' },
  'Medalhas de Guerra': { tipo: 'Equipamento', uso: 'Vestível', especial: 'Mostra que você sobreviveu a coisas (ou roubou de quem morreu). Impõe respeito entre goblins.' },
  'Aljava': { tipo: 'Equipamento', uso: 'Costas', especial: 'Duplica a quantidade de munição de um arco ou besta.' },
  'Corda e Gancho': { tipo: 'Equipamento', uso: 'Utilidade', especial: 'Adiciona +2 dados no teste de Habilidade para escalar.' },
  'Guarda-chuva': { tipo: 'Equipamento', uso: 'Uma mão', especial: 'Cobre até 4 goblins da chuva e reduz dano de queda (-1 ferimento).' },
  'Veneno': { tipo: 'Equipamento', uso: 'Consumível', especial: 'Colocado na bebida, causa 1 ferimento por minuto.' },
};

export const OCUPACOES = [
  {
    id: 'mercenario',
    dado: 1,
    nome: 'Mercenário',
    descricao: 'Porradeiro profissional que resolve tudo na base da violência bruta.',
    bonusAtributo: { atributo: 'combate', valor: 1, texto: 'Combate +1' },
    kitsEquipamento: [
      {
        id: 'merc-1',
        label: 'Espada e Escudo',
        itens: [
          { nome: 'Espada', qtd: 1 },
          { nome: 'Escudo', qtd: 1 },
        ],
      },
      {
        id: 'merc-2',
        label: '2 Machadinhas',
        itens: [
          { nome: 'Machadinha', qtd: 2 },
        ],
      },
      {
        id: 'merc-3',
        label: 'Machadão',
        itens: [
          { nome: 'Machadão', qtd: 1 },
        ],
      },
    ],
    tecnicas: [
      {
        nivel: 1,
        nome: 'Mestre de Armas',
        descricao: 'Você sempre rola +1 dado em todos os ataques que fizer lutando com sua arma favorita.',
      },
      {
        nivel: 2,
        nome: 'Ataque Giratório',
        descricao: 'Sempre que você causar dano a um inimigo com uma arma corporal, pode fazer mais um ataque contra outro inimigo que estiver ao seu alcance.',
      },
      {
        nivel: 3,
        nome: 'Ataque Brutal',
        descricao: 'Uma vez por dia, você pode declarar um Ataque Brutal. Faça um ataque corporal normalmente com o dobro de dados.',
      },
    ],
  },
  {
    id: 'cacador',
    dado: 2,
    nome: 'Caçador',
    descricao: 'Especialista em emboscadas, tiros à distância e caçar bichos (ou humanos).',
    bonusAtributo: { atributo: 'combate', valor: 1, texto: 'Combate +1' },
    kitsEquipamento: [
      {
        id: 'cac-1',
        label: '3 Adagas',
        itens: [
          { nome: 'Adaga', qtd: 3 },
        ],
      },
      {
        id: 'cac-2',
        label: 'Arco de Caça',
        itens: [
          { nome: 'Arco de Caça', qtd: 1 },
        ],
      },
      {
        id: 'cac-3',
        label: 'Pistola e Chapéu',
        itens: [
          { nome: 'Pistola', qtd: 1 },
          { nome: 'Chapéu', qtd: 1 },
        ],
      },
    ],
    tecnicas: [
      {
        nivel: 1,
        nome: 'Inimigo',
        descricao: 'Escolha uma espécie de criatura quando começar o jogo. Você sempre rola +1 dado em todos os ataques contra essa espécie de criatura.',
      },
      {
        nivel: 2,
        nome: 'Rastrear',
        descricao: 'Você sabe seguir pegadas e identificar a criatura das pegadas.',
      },
      {
        nivel: 3,
        nome: 'Tiro Certeiro',
        descricao: 'Uma vez por dia, você pode declarar um Tiro Certeiro. Faça um ataque à distância normalmente com o dobro de dados.',
      },
    ],
  },
  {
    id: 'gatuno',
    dado: 3,
    nome: 'Gatuno',
    descricao: 'Mestre da furtividade, trapaças e de pegar coisas brilhantes dos bolsos alheios.',
    bonusAtributo: { atributo: 'habilidade', valor: 1, texto: 'Habilidade +1' },
    kitsEquipamento: [
      {
        id: 'gat-1',
        label: '3 Adagas',
        itens: [
          { nome: 'Adaga', qtd: 3 },
        ],
      },
      {
        id: 'gat-2',
        label: 'Rapieira e Broquel',
        itens: [
          { nome: 'Rapieira', qtd: 1 },
          { nome: 'Broquel', qtd: 1 },
        ],
      },
      {
        id: 'gat-3',
        label: 'Pistola e Chapéu',
        itens: [
          { nome: 'Pistola', qtd: 1 },
          { nome: 'Chapéu', qtd: 1 },
        ],
      },
    ],
    tecnicas: [
      {
        nivel: 1,
        nome: 'Roubar',
        descricao: 'Conseguindo 1 hit em um teste de Habilidade, você pode roubar um objeto do bolso de qualquer pessoa sem que ela perceba.',
      },
      {
        nivel: 2,
        nome: 'Ataque Furtivo',
        descricao: 'Você sempre rola 2 dados a mais se fizer um ataque contra um alvo que não sabe onde você está.',
      },
      {
        nivel: 3,
        nome: 'Esconder',
        descricao: 'Uma vez por dia, você pode se esconder sem precisar fazer um teste. Você estará completamente escondido até se mexer ou emitir som.',
      },
    ],
  },
  {
    id: 'lider',
    dado: 4,
    nome: 'Líder',
    descricao: 'O goblin mandão que grita ordens e sobrevive mais tempo (geralmente atrás dos outros).',
    bonusAtributo: { atributo: 'vitalidade', valor: 1, texto: 'Vitalidade +1' },
    kitsEquipamento: [
      {
        id: 'lid-1',
        label: 'Espada e Medalhas de Guerra',
        itens: [
          { nome: 'Espada', qtd: 1 },
          { nome: 'Medalhas de Guerra', qtd: 1 },
        ],
      },
      {
        id: 'lid-2',
        label: 'Lança e Elmo',
        itens: [
          { nome: 'Lança', qtd: 1 },
          { nome: 'Elmo', qtd: 1 },
        ],
      },
      {
        id: 'lid-3',
        label: 'Espadona',
        itens: [
          { nome: 'Espadona', qtd: 1 },
        ],
      },
    ],
    tecnicas: [
      {
        nivel: 1,
        nome: 'Grito de Guerra',
        descricao: 'Uma vez por dia, você pode dar este grito. Faça um teste de Noção e, se conseguir 1 hit, todos os seus aliados ficarão com Combate +1 até o final da batalha.',
      },
      {
        nivel: 2,
        nome: 'Humilhação',
        descricao: 'Uma vez por dia, você pode gritar e xingar um aliado seu que eliminará todos os ferimentos dele.',
      },
      {
        nivel: 3,
        nome: 'Ataque Brutal',
        descricao: 'Uma vez por dia, você pode declarar um Ataque Brutal. Faça um ataque corporal normalmente com o dobro de dados.',
      },
    ],
  },
  {
    id: 'incendiario',
    dado: 5,
    nome: 'Incendiário',
    descricao: 'Piromaníaco irresponsável apaixonado por pólvora, fogo e grandes explosões.',
    bonusAtributo: { atributo: 'vitalidade', valor: 1, texto: 'Vitalidade +1' },
    kitsEquipamento: [
      {
        id: 'inc-1',
        label: 'Barril de Pólvora',
        itens: [
          { nome: 'Barril de Pólvora', qtd: 1 },
        ],
      },
      {
        id: 'inc-2',
        label: 'Pistola e Galinha Explosiva',
        itens: [
          { nome: 'Pistola', qtd: 1 },
          { nome: 'Galinha Explosiva', qtd: 1 },
        ],
      },
      {
        id: 'inc-3',
        label: 'Bacamarte e Chapéu',
        itens: [
          { nome: 'Bacamarte', qtd: 1 },
          { nome: 'Chapéu', qtd: 1 },
        ],
      },
    ],
    tecnicas: [
      {
        nivel: 1,
        nome: 'Resistência',
        descricao: 'Você sempre recebe 1 ferimento a menos de ataques de fogo ou tiro de armas de fogo.',
      },
      {
        nivel: 2,
        nome: 'Delírio',
        descricao: 'Você pode se livrar de todos os ferimentos se você explodir ou queimar completamente uma casa ou algo maior que isso.',
      },
      {
        nivel: 3,
        nome: 'Imunidade',
        descricao: 'Você é imune a fogo.',
      },
    ],
  },
  {
    id: 'bruxo',
    dado: 6,
    nome: 'Bruxo',
    descricao: 'Manipulador de forças arcanas instáveis e extremamente perigosas para ele mesmo.',
    bonusAtributo: { atributo: 'nocao', valor: 1, texto: 'Noção +1' },
    usaMagia: true,
    kitsEquipamento: [
      {
        id: 'bru-1',
        label: 'Cajado',
        itens: [
          { nome: 'Cajado', qtd: 1 },
        ],
      },
      {
        id: 'bru-2',
        label: 'Varinha e Cachecol',
        itens: [
          { nome: 'Varinha', qtd: 1 },
          { nome: 'Cachecol', qtd: 1 },
        ],
      },
      {
        id: 'bru-3',
        label: 'Vassoura e Chapéu',
        itens: [
          { nome: 'Vassoura', qtd: 1 },
          { nome: 'Chapéu', qtd: 1 },
        ],
      },
    ],
    tecnicas: [
      {
        nivel: 1,
        nome: 'Magias',
        descricao: 'Você pode conjurar magias da sua lista (escolha 3 magias). Para conjurar uma magia, faça um teste de Noção e consulte o efeito da magia.',
      },
      {
        nivel: 2,
        nome: 'Condutor Mágico',
        descricao: 'Se você conjurar a magia por uma varinha, cajado ou outro Condutor Mágico, você rola 1 dado a mais.',
      },
      {
        nivel: 3,
        nome: 'Implacável',
        descricao: 'Uma vez por dia, você pode conjurar uma magia sem rolar os dados, apenas escolhendo o resultado.',
      },
    ],
  },
];

export const DESCRITORES = [
  {
    id: 'covarde',
    dado: 1,
    nome: 'Covarde',
    atributo: 'combate',
    valor: -1,
    texto: 'Combate -1',
  },
  {
    id: 'atrapalhado',
    dado: 2,
    nome: 'Atrapalhado',
    atributo: 'habilidade',
    valor: -1,
    texto: 'Habilidade -1',
  },
  {
    id: 'tapado',
    dado: 3,
    nome: 'Tapado',
    atributo: 'nocao',
    valor: -1,
    texto: 'Noção -1',
  },
  {
    id: 'fracote',
    dado: 4,
    nome: 'Fracote',
    atributo: 'vitalidade',
    valor: -1,
    texto: 'Vitalidade -1',
  },
  {
    id: 'mediocre',
    dado: 5,
    nome: 'Medíocre',
    atributo: null,
    valor: 0,
    texto: 'Não altera nada',
  },
  {
    id: 'supimpa',
    dado: 6,
    nome: 'Supimpa',
    atributo: 'escolha',
    valor: 1,
    texto: 'Escolha um atributo para ganhar +1',
  },
];

export const MAGIAS = [
  {
    id: 'fogo',
    nome: 'Fogo',
    efeitos: {
      0: 'Uma explosão queima seu rosto e você recebe 1 ferimento.',
      1: 'Uma bolinha de fogo capaz de iluminar o caminho. Não dá pra arremessá-la.',
      2: 'Uma grande bola de fogo que pode ser usada para iluminar lugares ou ser arremessada, causando automaticamente 3 ferimentos a um alvo visível.',
      3: 'Uma rajada de fogo engole todas as criaturas à sua frente, incluindo aliados. Todos receberão 4 ferimentos de fogo.',
    },
  },
  {
    id: 'gelo',
    nome: 'Gelo',
    efeitos: {
      0: 'Um dos seus braços se congela e não pode ser usado até o final do dia.',
      1: 'Um raio de frio atinge um inimigo que recebe 1 ferimento.',
      2: 'Um raio de frio atinge um inimigo que recebe 1 ferimento e não poderá agir no seu próximo turno.',
      3: 'Todas as criaturas visíveis, incluindo aliados, ficam completamente congelados por alguns minutos (mas estarão conscientes embaixo do gelo).',
    },
  },
  {
    id: 'troca',
    nome: 'Troca',
    efeitos: {
      0: 'Sua roupa é trocada pela roupa de outro personagem aleatório.',
      1: 'Você desaparece e aparece em um local à sua escolha. Suas roupas e pertences ficam para trás.',
      2: 'Você desaparece e aparece em um local à sua escolha. Suas roupas e pertences vão junto.',
      3: 'Você desaparece e aparece em um local aleatório desconhecido.',
    },
  },
  {
    id: 'morte',
    nome: 'Morte',
    efeitos: {
      0: 'Sua pele cai e você vira um esqueleto ambulante. Perca permanentemente 1 de Habilidade e 1 de Vitalidade.',
      1: 'Você pode animar um esqueleto que esteja inteiro. Ele lutará para você por 2 turnos.',
      2: 'Você pode animar um esqueleto que esteja inteiro. Ele lutará para você até o final da batalha.',
      3: 'Todos os esqueletos a até 10 metros de você ganham vida e começam a dançar por 1 hora.',
    },
  },
  {
    id: 'relampago',
    nome: 'Relâmpago',
    efeitos: {
      0: 'Um relâmpago cai em cima de você e causa 1 ferimento.',
      1: 'Um relâmpago cai em um inimigo à sua escolha e causa 1 ferimento.',
      2: 'Um relâmpago cai em até 4 inimigos à sua escolha e causa 1 ferimento em cada um.',
      3: 'Uma tempestade se forma no céu. Relâmpagos caem aleatoriamente até o final da batalha.',
    },
  },
  {
    id: 'cura',
    nome: 'Cura',
    efeitos: {
      0: 'Sua pele fica pálida e você fica tonto. Perca 1 de Vitalidade até o final do dia.',
      1: 'Um aliado ao seu toque remove 1 ferimento.',
      2: 'Um aliado ao seu toque remove todos seus ferimentos.',
      3: 'Todas as criaturas visíveis, incluindo inimigos, removem todos seus ferimentos.',
    },
  },
  {
    id: 'planta',
    nome: 'Planta',
    efeitos: {
      0: 'Nascem folhas e flores por todo o seu corpo.',
      1: 'Você cria plantas ou arbustos com o seu toque na terra.',
      2: 'Você pode criar plantas ou arbustos em qualquer lugar visível. Você pode usar isso para prender os pés de inimigos.',
      3: 'Surge um matagal cheio de plantas à sua volta (raio de 5 metros de você).',
    },
  },
];

export const CARACTERISTICAS_TABELA = [
  // Coluna 1
  { col: 1, row: 1, nome: 'Bomba-relógio' },
  { col: 1, row: 2, nome: 'Cinzento' },
  { col: 1, row: 3, nome: 'Amaldiçoado' },
  { col: 1, row: 4, nome: 'Tom bélico' },
  { col: 1, row: 5, nome: 'Flutulência' },
  { col: 1, row: 6, nome: '[Role 2 vezes]', role2x: true },
  // Coluna 2
  { col: 2, row: 1, nome: 'Minicabeça' },
  { col: 2, row: 2, nome: 'Cabeção' },
  { col: 2, row: 3, nome: 'Linguão' },
  { col: 2, row: 4, nome: 'Olho gigante' },
  { col: 2, row: 5, nome: 'Pés gigantes' },
  { col: 2, row: 6, nome: 'Mão gigante' },
  // Coluna 3
  { col: 3, row: 1, nome: 'Apêndice extra' },
  { col: 3, row: 2, nome: 'Orelha extra' },
  { col: 3, row: 3, nome: 'Nariz extra' },
  { col: 3, row: 4, nome: 'Olhos extras' },
  { col: 3, row: 5, nome: 'Braço extra' },
  { col: 3, row: 6, nome: 'Cabeça extra' },
  // Coluna 4
  { col: 4, row: 1, nome: 'Poros fedidos' },
  { col: 4, row: 2, nome: 'Pintas' },
  { col: 4, row: 3, nome: 'Listras' },
  { col: 4, row: 4, nome: 'Pompom' },
  { col: 4, row: 5, nome: 'Chifre' },
  { col: 4, row: 6, nome: 'Cicatrizes' },
  // Coluna 5
  { col: 5, row: 1, nome: 'Verdura' },
  { col: 5, row: 2, nome: 'Minion' },
  { col: 5, row: 3, nome: 'Galináceo' },
  { col: 5, row: 4, nome: 'Peixoso' },
  { col: 5, row: 5, nome: 'Felino' },
  { col: 5, row: 6, nome: 'Aracnídeo' },
  // Coluna 6
  { col: 6, row: 1, nome: '[Role 2 vezes]', role2x: true },
  { col: 6, row: 2, nome: 'Fosforescente' },
  { col: 6, row: 3, nome: 'Colorido' },
  { col: 6, row: 4, nome: 'Amarelo' },
  { col: 6, row: 5, nome: 'Azul' },
  { col: 6, row: 6, nome: 'Vermelho' },
];

export const CARACTERISTICAS = [
  { nome: 'Amaldiçoado', descricao: 'Você acha que é um humano que foi amaldiçoado e precisa quebrar a maldição. Mas, na verdade, você é só um goblin perdido.' },
  { nome: 'Amarelo', descricao: 'Sua pele é amarela.' },
  { nome: 'Apêndice extra', descricao: 'Você tem dois apêndices. Você tem o dobro de chance de ter apendicite.' },
  { nome: 'Aracnídeo', descricao: 'Você consegue escalar superfícies lisas e pode defecar cordas de seda.' },
  { nome: 'Azul', descricao: 'Sua pele é azul.' },
  { nome: 'Bomba-relógio', descricao: 'Você pode explodir a qualquer momento. Sempre que alguém fala algo relacionado com fogo ou explosão role um dado. Se cair "1", você explode.' },
  { nome: 'Braço extra', descricao: 'Você tem um braço extra que sai do meio das suas costas.' },
  { nome: 'Cabeça extra', descricao: 'Você tem duas cabeças. O que não quer dizer muita coisa, já que duas cabeças de goblin não pensam melhor que uma.' },
  { nome: 'Cabeção', descricao: 'Você tem um cabeção que contém um cérebro gigante. Você pode saber de qualquer coisa e conhecimento obscuro, mas não pode usar elmos ou bonés.' },
  { nome: 'Chifre', descricao: 'Você tem um grande e imponente chifre de unicórnio saindo da sua testa.' },
  { nome: 'Cicatrizes', descricao: 'Você tem cicatrizes por todo o corpo.' },
  { nome: 'Cinzento', descricao: 'Sua pele é cinza e enrugada. Você pode ter barba branca comprida se quiser.' },
  { nome: 'Colorido', descricao: 'Sua pele tem vários tons e cores. Toda manhã, as cores mudam de lugar.' },
  { nome: 'Felino', descricao: 'Você acha que é um gato e vive se lambendo, miando e ronronando.' },
  { nome: 'Flutulência', descricao: 'Você vive se peidando, mas se quiser pode usar isso para dar saltos de até 6 metros de altura ou correr até o dobro da velocidade.' },
  { nome: 'Fosforescente', descricao: 'Sua pele é de um tom verde fosforescente. Você brilha no escuro.' },
  { nome: 'Galináceo', descricao: 'Você acha que é uma galinha e vive cacarejando e ciscando.' },
  { nome: 'Linguão', descricao: 'Você possui uma língua gigante. Você não tem muito controle sobre ela, então ela vive fora da sua boca babando e impedindo que você fale direito.' },
  { nome: 'Listras', descricao: 'Você possui listras azuis por todo o corpo.' },
  { nome: 'Mão gigante', descricao: 'Uma das suas mãos tem o dobro do tamanho de uma mão de goblin comum.' },
  { nome: 'Minicabeça', descricao: 'Você possui uma cabeça muito pequena. Seus olhos parecem que vão saltar do rosto (talvez vão!) e você não pode usar elmos.' },
  { nome: 'Minion', descricao: 'Você gosta de usar camiseta amarela e odeia qualquer um que use vermelho. Acredita em qualquer mentira.' },
  { nome: 'Nariz extra', descricao: 'Você possui um nariz extra no cotovelo.' },
  { nome: 'Olho gigante', descricao: 'Um dos seus olhos é gigante e raramente pisca.' },
  { nome: 'Olhos extras', descricao: 'Você possui 1d6 olhos a mais na cabeça (em vários lugares diferentes).' },
  { nome: 'Orelha extra', descricao: 'Você possui uma orelha extra embaixo do sovaco.' },
  { nome: 'Peixoso', descricao: 'Você acha que é um peixe e precisa estar sempre molhado.' },
  { nome: 'Pés gigantes', descricao: 'Seus pés são gigantes. Você não pode usar nenhum tipo de calçado.' },
  { nome: 'Pintas', descricao: 'Você possui pintas cor de rosa espalhadas por todo o corpo. Algumas têm formato de coração.' },
  { nome: 'Pompom', descricao: 'Você possui um pequeno rabo com um pompom na ponta, como de um poodle bem tosado.' },
  { nome: 'Poros fedidos', descricao: 'Você exala um odor extremamente desagradável e ninguém consegue ficar perto de você por muito tempo sem ficar nauseado.' },
  { nome: 'Tom bélico', descricao: 'Sempre que você conversa com alguém, este se sentirá ofendido sem razão.' },
  { nome: 'Verdura', descricao: 'Você acha que é uma planta e insiste em fazer fotossíntese.' },
  { nome: 'Vermelho', descricao: 'Sua pele é vermelha.' },
];
