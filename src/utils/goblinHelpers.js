import {
  NOMES_TABELA,
  OCUPACOES,
  DESCRITORES,
  CARACTERISTICAS_TABELA,
  CARACTERISTICAS,
  MAGIAS,
  EQUIPAMENTOS_DETALHES,
} from '../data/goblinsData';

const d6 = () => Math.floor(Math.random() * 6) + 1;

/**
 * Calcula os atributos finais automaticamente com base na Ocupação e Descritor.
 * Regra: Todos começam em 2. Ocupação dá +1 em um atributo. Descritor dá -1, 0 ou +1 à escolha (Supimpa).
 */
export function calcularAtributos(ocupacaoId, descritorId, supimpaAtributo = 'combate') {
  const base = {
    combate: 2,
    habilidade: 2,
    nocao: 2,
    vitalidade: 2,
  };

  const ocupacao = OCUPACOES.find((o) => o.id === ocupacaoId);
  if (ocupacao && ocupacao.bonusAtributo) {
    base[ocupacao.bonusAtributo.atributo] += ocupacao.bonusAtributo.valor;
  }

  const descritor = DESCRITORES.find((d) => d.id === descritorId);
  if (descritor) {
    if (descritor.atributo === 'escolha') {
      const alvo = supimpaAtributo || 'combate';
      base[alvo] += descritor.valor;
    } else if (descritor.atributo) {
      base[descritor.atributo] = Math.max(0, base[descritor.atributo] + descritor.valor);
    }
  }

  return base;
}

/**
 * Resolve o nome sorteado (incluindo regras especiais da linha 6).
 */
export function sortearNomeGoblin(nomeJogador = '') {
  const col = d6();
  const row = d6();
  const entrada = NOMES_TABELA.find((n) => n.col === col && n.row === row);

  if (!entrada) return 'Plaft';

  if (entrada.especial === 'inverter_nome' && nomeJogador.trim().length > 0) {
    const invertido = nomeJogador.trim().split('').reverse().join('');
    return invertido.charAt(0).toUpperCase() + invertido.slice(1).toLowerCase();
  }

  return entrada.nome;
}

/**
 * Sorteia característica na tabela 6x6, resolvendo automaticamente o "[Role 2 vezes]".
 */
export function sortearCaracteristicas() {
  const escolhidas = [];
  let rolagensRestantes = 1;
  let tentativasSeguranca = 0;

  while (rolagensRestantes > 0 && tentativasSeguranca < 10) {
    tentativasSeguranca++;
    rolagensRestantes--;

    const col = d6();
    const row = d6();
    const item = CARACTERISTICAS_TABELA.find((c) => c.col === col && c.row === row);

    if (item?.role2x) {
      rolagensRestantes += 2;
    } else if (item) {
      const detalhes = CARACTERISTICAS.find((c) => c.nome === item.nome);
      if (detalhes && !escolhidas.some((e) => e.nome === detalhes.nome)) {
        escolhidas.push(detalhes);
      } else {
        // Evita duplicata exata
        rolagensRestantes += 1;
      }
    }
  }

  return escolhidas.length > 0 ? escolhidas : [CARACTERISTICAS[0]];
}

/**
 * Monta os itens detalhados do kit selecionado.
 */
export function montarInventarioDoKit(kit) {
  if (!kit) return [];
  return kit.itens.map((item) => {
    const info = EQUIPAMENTOS_DETALHES[item.nome] || {
      tipo: 'Item',
      uso: 'Geral',
      especial: '',
    };
    return {
      id: `${item.nome}-${Math.random().toString(36).slice(2, 7)}`,
      nome: item.nome,
      qtd: item.qtd || 1,
      ...info,
      durabilidadeAtual: info.durabilidade ?? null,
    };
  });
}

/**
 * Gera um Goblin 100% aleatório seguindo todas as etapas do livro.
 */
export function gerarGoblinAleatorio(nomeJogador = '', parentesco = '') {
  const nomeBase = sortearNomeGoblin(nomeJogador);
  const nomeFinal = parentesco ? `${nomeBase}, ${parentesco}` : nomeBase;

  const ocupacao = OCUPACOES[Math.floor(Math.random() * OCUPACOES.length)];
  const descritor = DESCRITORES[Math.floor(Math.random() * DESCRITORES.length)];

  const atributosLista = ['combate', 'habilidade', 'nocao', 'vitalidade'];
  const supimpaAtributo = atributosLista[Math.floor(Math.random() * atributosLista.length)];

  const kitEscolhido =
    ocupacao.kitsEquipamento[Math.floor(Math.random() * ocupacao.kitsEquipamento.length)];

  const caracteristicas = sortearCaracteristicas();

  let magiasSelecionadas = [];
  if (ocupacao.usaMagia) {
    const embaralhadas = [...MAGIAS].sort(() => 0.5 - Math.random());
    magiasSelecionadas = embaralhadas.slice(0, 3).map((m) => m.id);
  }

  const atributos = calcularAtributos(ocupacao.id, descritor.id, supimpaAtributo);

  return {
    id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
    nome: nomeFinal,
    sobrenomeFamilia: '',
    ocupacaoId: ocupacao.id,
    descritorId: descritor.id,
    supimpaAtributo: descritor.id === 'supimpa' ? supimpaAtributo : null,
    nivel: 1,
    atributos,
    ferimentos: 0,
    caracteristicas,
    kitId: kitEscolhido.id,
    equipamentos: montarInventarioDoKit(kitEscolhido),
    magias: magiasSelecionadas,
    inimigoFavorito: ocupacao.id === 'cacador' ? 'Humanos' : '',
    armaFavorita: ocupacao.id === 'mercenario' ? kitEscolhido.itens[0]?.nome || '' : '',
    anotacoes: '',
    morto: false,
    motivoMorte: '',
    criadoEm: new Date().toISOString(),
  };
}
