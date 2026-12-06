import React, { useState } from 'react';
import {
  Skull,
  Heart,
  Shield,
  Sword,
  Wand2,
  Award,
  Plus,
  Minus,
  Trash2,
  UserPlus,
  Flame,
  Sparkles,
  PackagePlus,
  PartyPopper,
  ChevronDown,
  ChevronUp,
  ScrollText,
} from 'lucide-react';
import {
  OCUPACOES,
  DESCRITORES,
  MAGIAS,
  EQUIPAMENTOS_DETALHES,
} from '../data/goblinsData';

export default function CharacterSheet({
  ficha,
  onUpdate,
  onDelete,
  onCriarParente,
}) {
  const [novoItemNome, setNovoItemNome] = useState('');
  const [magiasExpandidas, setMagiasExpandidas] = useState({});

  if (!ficha) return null;

  const toggleMagiaExpandida = (magiaId) => {
    setMagiasExpandidas((prev) => ({
      ...prev,
      [magiaId]: !prev[magiaId],
    }));
  };

  const ocupacao = OCUPACOES.find((o) => o.id === ficha.ocupacaoId);
  const descritor = DESCRITORES.find((d) => d.id === ficha.descritorId);

  const vitalidadeMax = ficha.atributos.vitalidade;
  const morreuPorFerimento = ficha.ferimentos > vitalidadeMax;
  const nivel4Explosao = ficha.nivel >= 4;
  const estaMorto = ficha.morto || morreuPorFerimento;

  const alterarFerimentos = (delta) => {
    const novoValor = Math.max(0, ficha.ferimentos + delta);
    const passouVitalidade = novoValor > vitalidadeMax;
    onUpdate({
      ...ficha,
      ferimentos: novoValor,
      morto: passouVitalidade ? true : ficha.morto,
      motivoMorte:
        passouVitalidade && !ficha.motivoMorte
          ? 'Recebeu mais ferimentos que sua Vitalidade!'
          : ficha.motivoMorte,
    });
  };

  const alterarNivel = (delta) => {
    const novoNivel = Math.min(4, Math.max(1, ficha.nivel + delta));
    onUpdate({
      ...ficha,
      nivel: novoNivel,
      morto: novoNivel >= 4 ? true : ficha.morto,
      motivoMorte:
        novoNivel >= 4
          ? 'Chegou ao Nível 4 e explodiu de alegria!'
          : ficha.motivoMorte,
    });
  };

  const alterarAtributo = (attr, delta) => {
    onUpdate({
      ...ficha,
      atributos: {
        ...ficha.atributos,
        [attr]: Math.max(0, ficha.atributos[attr] + delta),
      },
    });
  };

  const alterarDurabilidade = (itemId, delta) => {
    const atualizados = ficha.equipamentos.map((item) => {
      if (item.id !== itemId || item.durabilidadeAtual === null) return item;
      const max = item.durabilidade ?? 0;
      const nova = Math.min(max, Math.max(0, item.durabilidadeAtual + delta));
      return { ...item, durabilidadeAtual: nova };
    });
    onUpdate({ ...ficha, equipamentos: atualizados });
  };

  const adicionarItemInventario = (e) => {
    e.preventDefault();
    if (!novoItemNome.trim()) return;
    const nomeLimpo = novoItemNome.trim();
    const catalogo = EQUIPAMENTOS_DETALHES[nomeLimpo];

    const novoObj = {
      id: `${nomeLimpo}-${Date.now()}`,
      nome: nomeLimpo,
      qtd: 1,
      tipo: catalogo?.tipo || 'Saque / Tralha',
      uso: catalogo?.uso || 'Geral',
      ataque: catalogo?.ataque || null,
      bonus: catalogo?.bonus || null,
      durabilidade: catalogo?.durabilidade ?? null,
      durabilidadeAtual: catalogo?.durabilidade ?? null,
      especial: catalogo?.especial || 'Item obtido durante a aventura.',
    };

    onUpdate({
      ...ficha,
      equipamentos: [...ficha.equipamentos, novoObj],
    });
    setNovoItemNome('');
  };

  const removerItemInventario = (itemId) => {
    onUpdate({
      ...ficha,
      equipamentos: ficha.equipamentos.filter((i) => i.id !== itemId),
    });
  };

  const toggleExplodirManual = () => {
    const vaiMorrer = !estaMorto;
    onUpdate({
      ...ficha,
      morto: vaiMorrer,
      motivoMorte: vaiMorrer ? 'Explodiu espontaneamente em pedacinhos!' : '',
    });
  };

  const magiasDoBruxo = MAGIAS.filter((m) => ficha.magias?.includes(m.id));

  return (
    <div
      className={`rounded-2xl border p-6 shadow-sm dark:shadow-xl transition-colors duration-200 ${
        estaMorto
          ? 'bg-red-50/80 border-red-300 dark:bg-red-950/20 dark:border-red-800/70'
          : 'bg-white border-stone-200 dark:bg-stone-900 dark:border-stone-800'
      }`}
    >
      {/* BANNER DE MORTE / EXPLOSÃO */}
      {estaMorto && (
        <div className="mb-6 p-4 rounded-xl bg-red-100 border border-red-300 dark:bg-red-950/80 dark:border-red-600 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            {nivel4Explosao ? (
              <PartyPopper className="w-7 h-7 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            ) : (
              <Skull className="w-7 h-7 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            )}
            <div>
              <h4 className="font-black text-red-800 dark:text-red-300 uppercase tracking-wide text-sm">
                {nivel4Explosao
                  ? 'KABOOM! Explodiu de Alegria no Nível 4!'
                  : 'Este Goblin Bateu as Botas!'}
              </h4>
              <p className="text-xs text-red-700 dark:text-red-200/80 mt-0.5">
                {ficha.motivoMorte ||
                  'Não se preocupe: goblins se multiplicam como coelhos. Chame um parente para vingá-lo!'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onCriarParente(ficha)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-lime-500 hover:bg-lime-400 text-stone-950 font-extrabold text-xs transition cursor-pointer shrink-0 shadow-sm"
          >
            <UserPlus className="w-4 h-4" />
            Criar Parente Vingador
          </button>
        </div>
      )}

      {/* CABEÇALHO DA FICHA */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-3xl font-black text-stone-900 dark:text-stone-100">
              {ficha.nome}
              {ficha.sobrenomeFamilia ? ` ${ficha.sobrenomeFamilia}` : ''}
            </h2>
            <span className="px-3 py-1 rounded-full bg-lime-500/15 dark:bg-lime-500/20 text-lime-700 dark:text-lime-400 text-xs font-extrabold uppercase">
              {ocupacao?.nome} {descritor?.nome}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-stone-600 dark:text-stone-400">
            <span>
              Bônus Ocupação:{' '}
              <strong className="text-stone-900 dark:text-stone-200">
                {ocupacao?.bonusAtributo.texto}
              </strong>
            </span>
            <span>•</span>
            <span>
              Descritor:{' '}
              <strong className="text-stone-900 dark:text-stone-200">{descritor?.texto}</strong>
            </span>
            {ficha.armaFavorita && (
              <>
                <span>•</span>
                <span>
                  Arma Favorita (+1d):{' '}
                  <strong className="text-amber-700 dark:text-amber-400">{ficha.armaFavorita}</strong>
                </span>
              </>
            )}
            {ficha.inimigoFavorito && (
              <>
                <span>•</span>
                <span>
                  Inimigo (+1d):{' '}
                  <strong className="text-amber-700 dark:text-amber-400">{ficha.inimigoFavorito}</strong>
                </span>
              </>
            )}
          </div>
        </div>

        {/* CONTROLE DE NÍVEL E EXPLOSÃO */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl px-3 py-2">
            <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span className="text-xs font-bold text-stone-600 dark:text-stone-400 uppercase">
              Nível
            </span>
            <button
              type="button"
              onClick={() => alterarNivel(-1)}
              className="p-1 rounded bg-stone-200 hover:bg-stone-300 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 cursor-pointer"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="text-lg font-black text-amber-600 dark:text-amber-400 w-5 text-center">
              {ficha.nivel}
            </span>
            <button
              type="button"
              onClick={() => alterarNivel(1)}
              className="p-1 rounded bg-stone-200 hover:bg-stone-300 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 cursor-pointer"
              title="Subir nível (Nível 4 explode de alegria!)"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          <button
            type="button"
            onClick={toggleExplodirManual}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              estaMorto
                ? 'bg-stone-100 border-stone-300 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-700'
                : 'bg-red-50 border-red-300 text-red-700 hover:bg-red-100 dark:bg-red-500/10 dark:border-red-500/40 dark:text-red-400 dark:hover:bg-red-500/20'
            }`}
          >
            <Flame className="w-4 h-4" />
            {estaMorto ? 'Ressuscitar Goblin' : 'Explodir Goblin'}
          </button>

          <button
            type="button"
            onClick={() => onDelete(ficha.id)}
            className="p-2.5 rounded-xl bg-stone-50 hover:bg-red-50 dark:bg-stone-950 dark:hover:bg-red-950/60 border border-stone-200 hover:border-red-300 dark:border-stone-800 dark:hover:border-red-800 text-stone-500 hover:text-red-600 dark:hover:text-red-400 transition cursor-pointer"
            title="Excluir ficha permanentemente"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* BLOCO DE ATRIBUTOS E FERIMENTOS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 border-b border-stone-200 dark:border-stone-800">
        {/* 4 Atributos */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { key: 'combate', label: 'Combate', sub: 'Dados de ataque' },
            { key: 'habilidade', label: 'Habilidade', sub: 'Fora de combate' },
            { key: 'nocao', label: 'Noção', sub: 'Conhecimento / Magia' },
            { key: 'vitalidade', label: 'Vitalidade', sub: 'Limite ferimentos' },
          ].map((attr) => (
            <div
              key={attr.key}
              className="bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-2xl p-3.5 flex flex-col items-center justify-between text-center"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                {attr.label}
              </span>

              <div className="flex items-center gap-2 my-2">
                <button
                  type="button"
                  onClick={() => alterarAtributo(attr.key, -1)}
                  className="w-6 h-6 rounded-lg bg-stone-200 hover:bg-stone-300 dark:bg-stone-900 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-400 flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-3xl font-black text-lime-700 dark:text-lime-400">
                  {ficha.atributos[attr.key]}
                </span>
                <button
                  type="button"
                  onClick={() => alterarAtributo(attr.key, 1)}
                  className="w-6 h-6 rounded-lg bg-stone-200 hover:bg-stone-300 dark:bg-stone-900 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-400 flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>

              <span className="text-[10px] text-stone-500">{attr.sub}</span>
            </div>
          ))}
        </div>

        {/* Rastreador de Ferimentos */}
        <div className="lg:col-span-5 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 flex items-center gap-1.5">
              <Heart className="w-4 h-4" />
              Ferimentos Recebidos
            </span>
            <span className="text-xs text-stone-600 dark:text-stone-400">
              Morre se passar de <strong>{vitalidadeMax}</strong>
            </span>
          </div>

          <div className="flex items-center justify-between my-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              {Array.from({ length: Math.max(vitalidadeMax + 1, ficha.ferimentos) }).map(
                (_, idx) => {
                  const preenchido = idx < ficha.ferimentos;
                  const fatal = idx >= vitalidadeMax;
                  return (
                    <span
                      key={idx}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold border ${
                        preenchido
                          ? fatal
                            ? 'bg-red-600 border-red-500 text-white'
                            : 'bg-red-500/90 border-red-500 text-white'
                          : fatal
                          ? 'bg-red-50 border-dashed border-red-300 text-red-500 dark:bg-stone-900/40 dark:border-red-900/60 dark:text-red-700'
                          : 'bg-white border-stone-300 text-stone-500 dark:bg-stone-900 dark:border-stone-700 dark:text-stone-600'
                      }`}
                    >
                      {fatal ? <Skull className="w-3.5 h-3.5" /> : idx + 1}
                    </span>
                  );
                }
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-2">
              <button
                type="button"
                onClick={() => alterarFerimentos(-1)}
                className="px-3 py-2 rounded-xl bg-stone-200 hover:bg-stone-300 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-sm cursor-pointer"
                title="Descansar 1 noite (-1 ferimento)"
              >
                -1
              </button>
              <button
                type="button"
                onClick={() => alterarFerimentos(1)}
                className="px-3 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm cursor-pointer"
                title="Sofrer +1 ferimento"
              >
                +1
              </button>
            </div>
          </div>

          <p className="text-[11px] text-stone-500">
            Cada noite de descanso remove 1 ferimento.
          </p>
        </div>
      </div>

      {/* TÉCNICAS DA OCUPAÇÃO (DESBLOQUEADAS POR NÍVEL) */}
      <div className="py-6 border-b border-stone-200 dark:border-stone-800 space-y-3">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-lime-700 dark:text-lime-400 flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Técnicas de {ocupacao?.nome}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {ocupacao?.tecnicas.map((tec) => {
            const desbloqueada = ficha.nivel >= tec.nivel;
            return (
              <div
                key={tec.nivel}
                className={`rounded-xl border p-4 transition ${
                  desbloqueada
                    ? 'bg-stone-50 dark:bg-stone-950 border-lime-500/50 dark:border-lime-500/40'
                    : 'bg-stone-100/60 dark:bg-stone-950/40 border-stone-200 dark:border-stone-800/60 opacity-60 dark:opacity-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-sm text-stone-900 dark:text-stone-100">
                    {tec.nome}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      desbloqueada
                        ? 'bg-lime-500/15 dark:bg-lime-500/20 text-lime-700 dark:text-lime-400'
                        : 'bg-stone-200 dark:bg-stone-800 text-stone-500'
                    }`}
                  >
                    Nível {tec.nivel} {desbloqueada ? '• Ativa' : '• Bloqueada'}
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  {tec.descricao}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* GRIMÓRIO DO BRUXO (SE FOR BRUXO) */}
      {magiasDoBruxo.length > 0 && (
        <div className="py-6 border-b border-stone-200 dark:border-stone-800 space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-purple-700 dark:text-purple-400 flex items-center gap-2">
            <Wand2 className="w-4 h-4" />
            Grimório de Magias (Teste de Noção: {ficha.atributos.nocao} dados)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
            {magiasDoBruxo.map((magia) => {
              const aberta = Boolean(magiasExpandidas[magia.id]);
              return (
                <div
                  key={magia.id}
                  className="bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-700/40 rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-extrabold text-purple-800 dark:text-purple-300">
                      Magia: {magia.nome}
                    </h4>
                    <button
                      type="button"
                      aria-expanded={aberta}
                      onClick={() => toggleMagiaExpandida(magia.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-700 dark:text-purple-300 hover:underline cursor-pointer shrink-0"
                    >
                      {aberta ? 'Recolher' : 'Ver tabela'}
                      {aberta ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="p-2 rounded bg-red-100/80 dark:bg-red-950/40 border border-red-200 dark:border-red-900/40 text-red-900 dark:text-red-200">
                      <strong>0 Hits:</strong> {magia.efeitos[0]}
                    </div>
                    <div className="p-2 rounded bg-white dark:bg-stone-950/70 border border-stone-200 dark:border-transparent text-stone-700 dark:text-stone-300">
                      <strong>1 Hit:</strong> {magia.efeitos[1]}
                    </div>
                    {aberta && (
                      <>
                        <div className="p-2 rounded bg-lime-100/80 dark:bg-lime-950/30 border border-lime-300 dark:border-lime-800/40 text-lime-900 dark:text-lime-200">
                          <strong>2 Hits:</strong> {magia.efeitos[2]}
                        </div>
                        <div className="p-2 rounded bg-amber-100/80 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800/40 text-amber-900 dark:text-amber-200">
                          <strong>3+ Hits:</strong> {magia.efeitos[3]}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CARACTERÍSTICAS E EQUIPAMENTOS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
        {/* Características */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-2">
            <ScrollText className="w-4 h-4" />
            Características Distintas
          </h3>

          <div className="space-y-2.5">
            {ficha.caracteristicas.map((c) => (
              <div
                key={c.nome}
                className="bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-3.5"
              >
                <div className="font-bold text-sm text-amber-700 dark:text-amber-300">{c.nome}</div>
                <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                  {c.descricao}
                </p>
              </div>
            ))}
          </div>

          {/* Anotações */}
          <div className="pt-2">
            <label className="block text-xs font-bold uppercase text-stone-600 dark:text-stone-400 mb-1.5">
              Anotações da Sessão
            </label>
            <textarea
              rows={3}
              value={ficha.anotacoes || ''}
              onChange={(e) =>
                onUpdate({ ...ficha, anotacoes: e.target.value })
              }
              placeholder="Trilhas, ouro roubado, dívidas com o chefe..."
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 rounded-xl p-3 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:border-lime-500"
            />
          </div>
        </div>

        {/* Equipamentos e Inventário */}
        <div className="lg:col-span-7 space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400 flex items-center gap-2">
            <Sword className="w-4 h-4" />
            Equipamentos e Saques
          </h3>

          <div className="space-y-2.5">
            {ficha.equipamentos.map((item) => (
              <div
                key={item.id}
                className="bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-stone-900 dark:text-stone-100">
                      {item.qtd > 1 ? `${item.qtd}x ` : ''}
                      {item.nome}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-[11px] text-stone-600 dark:text-stone-300">
                      {item.tipo} • {item.uso}
                    </span>
                    {item.bonus && (
                      <span className="px-2 py-0.5 rounded bg-lime-500/15 dark:bg-lime-500/20 text-lime-700 dark:text-lime-400 text-[11px] font-bold">
                        {item.ataque} {item.bonus}
                      </span>
                    )}
                  </div>
                  {item.especial && item.especial !== 'Nenhum' && (
                    <p className="text-xs text-stone-500 dark:text-stone-400">{item.especial}</p>
                  )}
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  {item.durabilidadeAtual !== null && (
                    <div className="flex items-center gap-1.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-lg px-2.5 py-1 text-xs">
                      <Shield className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                      <span className="text-stone-500 dark:text-stone-400">Dur:</span>
                      <button
                        type="button"
                        onClick={() => alterarDurabilidade(item.id, -1)}
                        className="px-1.5 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 rounded text-stone-700 dark:text-stone-200 cursor-pointer"
                      >
                        -
                      </button>
                      <span
                        className={`font-bold ${
                          item.durabilidadeAtual === 0
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-sky-700 dark:text-sky-400'
                        }`}
                      >
                        {item.durabilidadeAtual}/{item.durabilidade}
                      </span>
                      <button
                        type="button"
                        onClick={() => alterarDurabilidade(item.id, 1)}
                        className="px-1.5 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 rounded text-stone-700 dark:text-stone-200 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => removerItemInventario(item.id)}
                    className="p-1.5 rounded-lg text-stone-400 dark:text-stone-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-stone-200/70 dark:hover:bg-stone-900 cursor-pointer"
                    title="Remover item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Adicionar novo saque */}
          <form onSubmit={adicionarItemInventario} className="flex gap-2 pt-2">
            <input
              type="text"
              list="catalogo-equipamentos"
              value={novoItemNome}
              onChange={(e) => setNovoItemNome(e.target.value)}
              placeholder="Adicionar item saqueado (ex: Cota de Malha, Penico, Veneno...)"
              className="flex-1 bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-lime-500"
            />
            <datalist id="catalogo-equipamentos">
              {Object.keys(EQUIPAMENTOS_DETALHES).map((eq) => (
                <option key={eq} value={eq} />
              ))}
            </datalist>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-lime-700 dark:text-lime-400 text-xs font-bold border border-stone-300 dark:border-stone-700 cursor-pointer"
            >
              <PackagePlus className="w-4 h-4" />
              Adicionar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
