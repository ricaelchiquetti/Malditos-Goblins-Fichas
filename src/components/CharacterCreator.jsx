import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  UserPlus,
  Shuffle,
  Shield,
  Sword,
  Wand2,
  AlertTriangle,
  Plus,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import {
  NOMES_UNICOS,
  OCUPACOES,
  DESCRITORES,
  CARACTERISTICAS,
  MAGIAS,
} from '../data/goblinsData';
import {
  calcularAtributos,
  sortearNomeGoblin,
  sortearCaracteristicas,
  montarInventarioDoKit,
  gerarGoblinAleatorio,
} from '../utils/goblinHelpers';

const ATRIBUTO_LABELS = {
  combate: 'Combate',
  habilidade: 'Habilidade',
  nocao: 'Noção',
  vitalidade: 'Vitalidade',
};

export default function CharacterCreator({ onSave, onCancel, parenteDe = null }) {
  const [nome, setNome] = useState('');
  const [sobrenomeFamilia, setSobrenomeFamilia] = useState(
    parenteDe?.sobrenomeFamilia || ''
  );
  const [nomeJogador, setNomeJogador] = useState('');
  const [ocupacaoId, setOcupacaoId] = useState('mercenario');
  const [descritorId, setDescritorId] = useState('mediocre');
  const [supimpaAtributo, setSupimpaAtributo] = useState('combate');
  const [kitId, setKitId] = useState('merc-1');
  const [caracteristicasSelecionadas, setCaracteristicasSelecionadas] = useState([
    CARACTERISTICAS[0],
  ]);
  const [caracteristicaDropdown, setCaracteristicaDropdown] = useState(
    CARACTERISTICAS[0].nome
  );
  const [magiasSelecionadas, setMagiasSelecionadas] = useState([
    'fogo',
    'gelo',
    'cura',
  ]);
  const [inimigoFavorito, setInimigoFavorito] = useState('Humanos');
  const [armaFavorita, setArmaFavorita] = useState('Espada');
  const [anotacoes, setAnotacoes] = useState(
    parenteDe
      ? `Veio vingar seu parente ${parenteDe.nome}!`
      : ''
  );

  const ocupacaoAtual = useMemo(
    () => OCUPACOES.find((o) => o.id === ocupacaoId) || OCUPACOES[0],
    [ocupacaoId]
  );

  const descritorAtual = useMemo(
    () => DESCRITORES.find((d) => d.id === descritorId) || DESCRITORES[4],
    [descritorId]
  );

  const atributosCalculados = useMemo(
    () => calcularAtributos(ocupacaoId, descritorId, supimpaAtributo),
    [ocupacaoId, descritorId, supimpaAtributo]
  );

  const kitAtual = useMemo(
    () =>
      ocupacaoAtual.kitsEquipamento.find((k) => k.id === kitId) ||
      ocupacaoAtual.kitsEquipamento[0],
    [ocupacaoAtual, kitId]
  );

  // Ao trocar de ocupação, seleciona automaticamente o 1º kit da nova ocupação
  const handleTrocarOcupacao = (novaOcupacaoId) => {
    setOcupacaoId(novaOcupacaoId);
    const novaOcupacao = OCUPACOES.find((o) => o.id === novaOcupacaoId);
    if (novaOcupacao && novaOcupacao.kitsEquipamento.length > 0) {
      const primeiroKit = novaOcupacao.kitsEquipamento[0];
      setKitId(primeiroKit.id);
      if (novaOcupacao.id === 'mercenario') {
        setArmaFavorita(primeiroKit.itens[0]?.nome || '');
      }
    }
  };

  const handleTrocarKit = (novoKitId) => {
    setKitId(novoKitId);
    const kit = ocupacaoAtual.kitsEquipamento.find((k) => k.id === novoKitId);
    if (kit && ocupacaoId === 'mercenario') {
      setArmaFavorita(kit.itens[0]?.nome || '');
    }
  };

  const handleAdicionarCaracteristica = () => {
    const encontrada = CARACTERISTICAS.find(
      (c) => c.nome === caracteristicaDropdown
    );
    if (
      encontrada &&
      !caracteristicasSelecionadas.some((c) => c.nome === encontrada.nome)
    ) {
      setCaracteristicasSelecionadas([...caracteristicasSelecionadas, encontrada]);
    }
  };

  const handleRemoverCaracteristica = (nomeCarac) => {
    if (caracteristicasSelecionadas.length <= 1) return;
    setCaracteristicasSelecionadas(
      caracteristicasSelecionadas.filter((c) => c.nome !== nomeCarac)
    );
  };

  const handleToggleMagia = (magiaId) => {
    if (magiasSelecionadas.includes(magiaId)) {
      setMagiasSelecionadas(magiasSelecionadas.filter((m) => m !== magiaId));
    } else if (magiasSelecionadas.length < 3) {
      setMagiasSelecionadas([...magiasSelecionadas, magiaId]);
    }
  };

  const handlePreencherTudoAleatorio = () => {
    const g = gerarGoblinAleatorio(nomeJogador);
    setNome(g.nome);
    setOcupacaoId(g.ocupacaoId);
    setDescritorId(g.descritorId);
    if (g.supimpaAtributo) setSupimpaAtributo(g.supimpaAtributo);
    setKitId(g.kitId);
    setCaracteristicasSelecionadas(g.caracteristicas);
    setMagiasSelecionadas(g.magias.length ? g.magias : ['fogo', 'gelo', 'cura']);
    if (g.armaFavorita) setArmaFavorita(g.armaFavorita);
    if (g.inimigoFavorito) setInimigoFavorito(g.inimigoFavorito);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nomeFinal = nome.trim() || sortearNomeGoblin(nomeJogador);
    const novaFicha = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      nome: nomeFinal,
      sobrenomeFamilia: sobrenomeFamilia.trim(),
      ocupacaoId,
      descritorId,
      supimpaAtributo: descritorId === 'supimpa' ? supimpaAtributo : null,
      nivel: 1,
      atributos: atributosCalculados,
      ferimentos: 0,
      caracteristicas: caracteristicasSelecionadas,
      kitId: kitAtual.id,
      equipamentos: montarInventarioDoKit(kitAtual),
      magias: ocupacaoAtual.usaMagia ? magiasSelecionadas : [],
      inimigoFavorito: ocupacaoId === 'cacador' ? inimigoFavorito : '',
      armaFavorita: ocupacaoId === 'mercenario' ? armaFavorita : '',
      anotacoes,
      morto: false,
      motivoMorte: '',
      criadoEm: new Date().toISOString(),
    };

    onSave(novaFicha);
  };

  const bruxoIncompleto =
    ocupacaoAtual.usaMagia && magiasSelecionadas.length !== 3;

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-sm dark:shadow-xl transition-colors duration-200">
      {/* Cabeçalho do Criador */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
        <div>
          <h2 className="text-2xl font-extrabold text-lime-700 dark:text-lime-400 flex items-center gap-2">
            <UserPlus className="w-6 h-6" />
            {parenteDe
              ? `Novo Parente Vingador de ${parenteDe.nome}`
              : 'Criar Novo Goblin'}
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Escolha nas listas abaixo — atributos, técnicas e equipamentos são preenchidos automaticamente.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePreencherTudoAleatorio}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm transition cursor-pointer shadow-md"
        >
          <Shuffle className="w-4 h-4" />
          Preencher Tudo Aleatório
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-8">
        {/* ETAPA 1: NOME */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-lime-500/15 dark:bg-lime-500/20 text-lime-700 dark:text-lime-400 text-xs font-bold uppercase tracking-wider">
              1ª Etapa
            </span>
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">Nome do Goblin</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 uppercase mb-1.5">
                Escolha da Tabela Oficial
              </label>
              <select
                value={NOMES_UNICOS.includes(nome) ? nome : ''}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === '[Inverta seu nome]' && nomeJogador.trim()) {
                    const inv = nomeJogador.trim().split('').reverse().join('');
                    setNome(inv.charAt(0).toUpperCase() + inv.slice(1).toLowerCase());
                  } else {
                    setNome(val);
                  }
                }}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-lime-500"
              >
                <option value="">-- Selecione um nome --</option>
                {NOMES_UNICOS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 uppercase mb-1.5">
                Nome Final (Editável)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex: Nhack, Plaft, Miojo..."
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-lime-500"
                />
                <button
                  type="button"
                  onClick={() => setNome(sortearNomeGoblin(nomeJogador))}
                  title="Sortear nome da tabela"
                  className="px-3 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-lime-700 dark:text-lime-400 border border-stone-300 dark:border-stone-700 transition cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-600 dark:text-stone-400 uppercase mb-1.5">
                Nome de Família / Clã (Opcional)
              </label>
              <input
                type="text"
                value={sobrenomeFamilia}
                onChange={(e) => setSobrenomeFamilia(e.target.value)}
                placeholder="Ex: Pé-de-Rato, Meleca..."
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-lime-500"
              />
            </div>
          </div>

          <div className="max-w-sm">
            <label className="block text-xs text-stone-500 mb-1">
              Seu nome real (usado automaticamente caso caia "[Inverta seu nome]")
            </label>
            <input
              type="text"
              value={nomeJogador}
              onChange={(e) => setNomeJogador(e.target.value)}
              placeholder="Ex: Tiago -> Ogait"
              className="w-full bg-stone-50 dark:bg-stone-950/60 border border-stone-300 dark:border-stone-800 rounded-lg px-3 py-1.5 text-xs text-stone-700 dark:text-stone-300 focus:outline-none focus:border-lime-500"
            />
          </div>
        </section>

        {/* ETAPA 2: OCUPAÇÃO E DESCRITOR */}
        <section className="space-y-4 pt-4 border-t border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-lime-500/15 dark:bg-lime-500/20 text-lime-700 dark:text-lime-400 text-xs font-bold uppercase tracking-wider">
              2ª Etapa
            </span>
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
              Ocupação, Descritor e Atributos Automáticos
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Ocupação */}
            <div className="bg-stone-50 dark:bg-stone-950/70 border border-stone-200 dark:border-stone-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase text-stone-600 dark:text-stone-400">
                  Ocupação
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const rand =
                      OCUPACOES[Math.floor(Math.random() * OCUPACOES.length)];
                    handleTrocarOcupacao(rand.id);
                  }}
                  className="text-xs text-lime-700 dark:text-lime-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Shuffle className="w-3 h-3" /> Sortear
                </button>
              </div>

              <select
                value={ocupacaoId}
                onChange={(e) => handleTrocarOcupacao(e.target.value)}
                className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-stone-900 dark:text-stone-100 focus:outline-none focus:border-lime-500"
              >
                {OCUPACOES.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.dado}. {o.nome} ({o.bonusAtributo.texto})
                  </option>
                ))}
              </select>

              <p className="text-xs text-stone-600 dark:text-stone-400">{ocupacaoAtual.descricao}</p>

              <div className="bg-white dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 rounded-lg p-3">
                <div className="text-xs font-bold text-lime-700 dark:text-lime-400 mb-1">
                  Técnica Inicial (Nível 1): {ocupacaoAtual.tecnicas[0].nome}
                </div>
                <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                  {ocupacaoAtual.tecnicas[0].descricao}
                </p>
              </div>
            </div>

            {/* Descritor */}
            <div className="bg-stone-50 dark:bg-stone-950/70 border border-stone-200 dark:border-stone-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase text-stone-600 dark:text-stone-400">
                  Descritor
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const rand =
                      DESCRITORES[Math.floor(Math.random() * DESCRITORES.length)];
                    setDescritorId(rand.id);
                  }}
                  className="text-xs text-lime-700 dark:text-lime-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Shuffle className="w-3 h-3" /> Sortear
                </button>
              </div>

              <select
                value={descritorId}
                onChange={(e) => setDescritorId(e.target.value)}
                className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-stone-900 dark:text-stone-100 focus:outline-none focus:border-lime-500"
              >
                {DESCRITORES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.dado}. {d.nome} ({d.texto})
                  </option>
                ))}
              </select>

              {descritorId === 'supimpa' ? (
                <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/30 rounded-lg p-3 space-y-2">
                  <label className="block text-xs font-bold text-amber-800 dark:text-amber-300">
                    Descritor Supimpa! Escolha qual atributo ganha +1:
                  </label>
                  <select
                    value={supimpaAtributo}
                    onChange={(e) => setSupimpaAtributo(e.target.value)}
                    className="w-full bg-white dark:bg-stone-900 border border-amber-400 dark:border-amber-500/50 rounded-lg px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
                  >
                    <option value="combate">Combate (+1)</option>
                    <option value="habilidade">Habilidade (+1)</option>
                    <option value="nocao">Noção (+1)</option>
                    <option value="vitalidade">Vitalidade (+1)</option>
                  </select>
                </div>
              ) : (
                <p className="text-xs text-stone-600 dark:text-stone-400">
                  Efeito nos atributos: <strong className="text-stone-900 dark:text-stone-200">{descritorAtual.texto}</strong>.
                </p>
              )}

              {/* Preview dos 4 Atributos Calculados */}
              <div className="pt-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2">
                  Atributos Calculados Automaticamente (Base 2)
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {Object.entries(atributosCalculados).map(([key, val]) => (
                    <div
                      key={key}
                      className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700/80 rounded-xl p-2.5 text-center"
                    >
                      <div className="text-[11px] text-stone-500 dark:text-stone-400 font-medium">
                        {ATRIBUTO_LABELS[key]}
                      </div>
                      <div className="text-2xl font-black text-lime-700 dark:text-lime-400 mt-0.5">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Equipamento Inicial da Ocupação */}
          <div className="bg-stone-50 dark:bg-stone-950/70 border border-stone-200 dark:border-stone-800 rounded-xl p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label className="text-xs font-bold uppercase text-stone-600 dark:text-stone-400 flex items-center gap-1.5">
                <Sword className="w-4 h-4 text-lime-700 dark:text-lime-400" />
                Kit de Equipamento Inicial ({ocupacaoAtual.nome})
              </label>
              <span className="text-xs text-stone-500">
                Preenchido automaticamente com estatísticas do livro
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ocupacaoAtual.kitsEquipamento.map((kit) => {
                const selecionado = kit.id === kitAtual.id;
                return (
                  <button
                    key={kit.id}
                    type="button"
                    onClick={() => handleTrocarKit(kit.id)}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                      selecionado
                        ? 'bg-lime-500/15 border-lime-500 text-stone-900 dark:text-stone-100'
                        : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:border-stone-300 dark:hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">{kit.label}</span>
                      {selecionado && (
                        <CheckCircle2 className="w-4 h-4 text-lime-700 dark:text-lime-400 shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Preview automático dos itens do Kit */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {montarInventarioDoKit(kitAtual).map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between font-bold text-stone-800 dark:text-stone-200">
                    <span>
                      {item.qtd > 1 ? `${item.qtd}x ` : ''}
                      {item.nome}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-lime-700 dark:text-lime-400 text-[11px]">
                      {item.tipo} • {item.uso}
                    </span>
                  </div>
                  {item.bonus && (
                    <div className="text-stone-700 dark:text-stone-300">
                      Ataque: <strong>{item.ataque}</strong> | Bônus:{' '}
                      <strong className="text-lime-700 dark:text-lime-400">{item.bonus}</strong>
                    </div>
                  )}
                  {item.durabilidade !== undefined && item.durabilidade !== null && (
                    <div className="text-stone-700 dark:text-stone-300">
                      Durabilidade: <strong className="text-sky-700 dark:text-sky-400">{item.durabilidade}</strong>
                    </div>
                  )}
                  {item.especial && item.especial !== 'Nenhum' && (
                    <div className="text-stone-500 dark:text-stone-400">{item.especial}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Extras específicos de Caçador ou Mercenário */}
            {ocupacaoId === 'cacador' && (
              <div className="pt-2">
                <label className="block text-xs font-bold text-amber-700 dark:text-amber-300 mb-1">
                  Técnica Nível 1 (Inimigo): Escolha sua espécie de criatura favorita (+1 dado nos ataques)
                </label>
                <input
                  type="text"
                  value={inimigoFavorito}
                  onChange={(e) => setInimigoFavorito(e.target.value)}
                  placeholder="Ex: Humanos, Elfos, Lobos, Galinhas..."
                  className="w-full sm:w-80 bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
                />
              </div>
            )}

            {ocupacaoId === 'mercenario' && (
              <div className="pt-2">
                <label className="block text-xs font-bold text-amber-700 dark:text-amber-300 mb-1">
                  Técnica Nível 1 (Mestre de Armas): Arma Favorita (+1 dado nos ataques)
                </label>
                <input
                  type="text"
                  value={armaFavorita}
                  onChange={(e) => setArmaFavorita(e.target.value)}
                  placeholder="Ex: Espada, Machadão, Machadinha..."
                  className="w-full sm:w-80 bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg px-3 py-2 text-sm text-stone-900 dark:text-stone-100"
                />
              </div>
            )}
          </div>

          {/* Grimório Automático do Bruxo */}
          {ocupacaoAtual.usaMagia && (
            <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-700/50 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-purple-800 dark:text-purple-300 flex items-center gap-2">
                  <Wand2 className="w-4 h-4" />
                  Grimório do Bruxo — Escolha exatamente 3 Magias ({magiasSelecionadas.length}/3)
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {MAGIAS.map((magia) => {
                  const ativa = magiasSelecionadas.includes(magia.id);
                  const desabilitada = !ativa && magiasSelecionadas.length >= 3;
                  return (
                    <button
                      key={magia.id}
                      type="button"
                      disabled={desabilitada}
                      onClick={() => handleToggleMagia(magia.id)}
                      className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                        ativa
                          ? 'bg-purple-100 dark:bg-purple-600/30 border-purple-500 dark:border-purple-400 text-stone-900 dark:text-stone-100'
                          : desabilitada
                          ? 'bg-stone-100/60 dark:bg-stone-950/40 border-stone-200 dark:border-stone-800/50 text-stone-400 dark:text-stone-600 cursor-not-allowed'
                          : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-purple-400 dark:hover:border-purple-500/50'
                      }`}
                    >
                      <div className="font-bold text-sm flex items-center justify-between">
                        <span>Magia: {magia.nome}</span>
                        {ativa && <CheckCircle2 className="w-4 h-4 text-purple-700 dark:text-purple-300" />}
                      </div>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-1 line-clamp-2">
                        2 Hits: {magia.efeitos[2]}
                      </p>
                    </button>
                  );
                })}
              </div>

              {bruxoIncompleto && (
                <p className="text-xs text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  Selecione 3 magias para concluir seu Bruxo.
                </p>
              )}
            </div>
          )}
        </section>

        {/* ETAPA 3: CARACTERÍSTICAS */}
        <section className="space-y-4 pt-4 border-t border-stone-200 dark:border-stone-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-lime-500/15 dark:bg-lime-500/20 text-lime-700 dark:text-lime-400 text-xs font-bold uppercase tracking-wider">
                3ª Etapa
              </span>
              <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                Característica Distinta
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setCaracteristicasSelecionadas(sortearCaracteristicas())}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 border border-stone-200 dark:border-transparent text-lime-700 dark:text-lime-400 text-xs font-bold transition cursor-pointer self-start"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Sortear na Tabela (c/ chance de Role 2x)
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <select
              value={caracteristicaDropdown}
              onChange={(e) => setCaracteristicaDropdown(e.target.value)}
              className="flex-1 bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-lime-500"
            >
              {CARACTERISTICAS.map((c) => (
                <option key={c.nome} value={c.nome}>
                  {c.nome}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAdicionarCaracteristica}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-100 text-sm font-semibold border border-stone-300 dark:border-stone-700 transition cursor-pointer"
            >
              <Plus className="w-4 h-4 text-lime-700 dark:text-lime-400" />
              Adicionar à Ficha
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {caracteristicasSelecionadas.map((carac) => (
              <div
                key={carac.nome}
                className="bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-3.5 flex items-start justify-between gap-3"
              >
                <div>
                  <div className="font-bold text-sm text-lime-700 dark:text-lime-400">
                    {carac.nome}
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                    {carac.descricao}
                  </p>
                </div>
                {caracteristicasSelecionadas.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoverCaracteristica(carac.nome)}
                    className="text-stone-400 dark:text-stone-500 hover:text-red-600 dark:hover:text-red-400 p-1 cursor-pointer"
                    title="Remover característica"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ANOTAÇÕES EXTRAS */}
        <section className="space-y-2 pt-4 border-t border-stone-200 dark:border-stone-800">
          <label className="block text-xs font-bold uppercase text-stone-600 dark:text-stone-400">
            Anotações / Histórico Rápido (Opcional)
          </label>
          <textarea
            rows={2}
            value={anotacoes}
            onChange={(e) => setAnotacoes(e.target.value)}
            placeholder="Ex: Irmão mais novo do Plaft que explodiu na caverna..."
            className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-lime-500"
          />
        </section>

        {/* AÇÕES DO FORMULÁRIO */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-stone-200 dark:border-stone-800">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-stone-200 hover:bg-stone-300 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-300 font-semibold text-sm transition cursor-pointer"
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            disabled={bruxoIncompleto}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-lime-500 hover:bg-lime-400 disabled:bg-stone-300 dark:disabled:bg-stone-700 disabled:text-stone-500 text-stone-950 font-extrabold text-sm transition cursor-pointer shadow-lg shadow-lime-500/10"
          >
            <Sparkles className="w-4 h-4" />
            Salvar Ficha do Goblin
          </button>
        </div>
      </form>
    </div>
  );
}
