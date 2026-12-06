import React, { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Skull,
  Download,
  Upload,
  Zap,
  Users,
  CheckCircle2,
  Sun,
  Moon,
  Swords,
} from 'lucide-react';
import { OCUPACOES, DESCRITORES } from './data/goblinsData';
import {
  carregarFichas,
  salvarFicha,
  salvarTodasFichas,
  excluirFicha,
} from './utils/storage';
import { gerarGoblinAleatorio } from './utils/goblinHelpers';
import CharacterCreator from './components/CharacterCreator';
import CharacterSheet from './components/CharacterSheet';

const THEME_STORAGE_KEY = 'malditos_goblins_theme';

export default function App() {
  const [fichas, setFichas] = useState([]);
  const [fichaAtivaId, setFichaAtivaId] = useState(null);
  const [modoCriacao, setModoCriacao] = useState(false);
  const [parenteReferencia, setParenteReferencia] = useState(null);
  const [tema, setTema] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'light'
        ? 'light'
        : 'dark';
    } catch {
      return 'dark';
    }
  });
  const fileInputRef = useRef(null);

  useEffect(() => {
    const isDark = tema === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, tema);
    } catch {
      // Ignora erro caso localStorage esteja indisponível
    }
  }, [tema]);

  useEffect(() => {
    const salvas = carregarFichas();
    setFichas(salvas);
    if (salvas.length > 0) {
      setFichaAtivaId(salvas[0].id);
    } else {
      setModoCriacao(true);
    }
  }, []);

  const fichaAtiva = fichas.find((f) => f.id === fichaAtivaId) || null;

  const toggleTema = () => {
    setTema((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSalvarNovaFicha = (novaFicha) => {
    const atualizadas = salvarFicha(novaFicha);
    setFichas(atualizadas);
    setFichaAtivaId(novaFicha.id);
    setModoCriacao(false);
    setParenteReferencia(null);
  };

  const handleAtualizarFicha = (fichaEditada) => {
    const atualizadas = salvarFicha(fichaEditada);
    setFichas(atualizadas);
  };

  const handleExcluirFicha = (id) => {
    const atualizadas = excluirFicha(id);
    setFichas(atualizadas);
    if (fichaAtivaId === id) {
      setFichaAtivaId(atualizadas[0]?.id || null);
      if (atualizadas.length === 0) setModoCriacao(true);
    }
  };

  const handleGerarInstantaneo = () => {
    const goblinPronto = gerarGoblinAleatorio();
    handleSalvarNovaFicha(goblinPronto);
  };

  const handleCriarParente = (goblinMorto) => {
    const parentes = ['Irmão', 'Primo', 'Cunhado', 'Sobrinho', 'Tio', 'Filho'];
    const grau = parentes[Math.floor(Math.random() * parentes.length)];
    const novoParente = gerarGoblinAleatorio('', `${grau} de ${goblinMorto.nome}`);
    novoParente.sobrenomeFamilia = goblinMorto.sobrenomeFamilia || '';
    novoParente.anotacoes = `Apareceu em questão de minutos para vingar ${goblinMorto.nome}!`;
    handleSalvarNovaFicha(novoParente);
  };

  const handleExportarJSON = () => {
    const blob = new Blob([JSON.stringify(fichas, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `malditos-goblins-fichas-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportarJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const importadas = JSON.parse(ev.target.result);
        if (Array.isArray(importadas)) {
          salvarTodasFichas(importadas);
          setFichas(importadas);
          if (importadas[0]) {
            setFichaAtivaId(importadas[0].id);
            setModoCriacao(false);
          }
        }
      } catch {
        alert('Arquivo JSON inválido.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 dark:bg-stone-950 dark:text-stone-100 flex flex-col transition-colors duration-200">
      {/* NAVBAR SUPERIOR */}
      <header className="border-b border-stone-200 dark:border-stone-800 bg-white/90 dark:bg-stone-900/90 backdrop-blur sticky top-0 z-20 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-lime-500 text-stone-950 flex items-center justify-center shadow-md">
              <Swords className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-lime-700 dark:text-lime-400 leading-none">
                MALDITOS GOBLINS
              </h1>
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                Gerador & Gerenciador de Fichas • 3ª Edição
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleGerarInstantaneo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs transition cursor-pointer shadow-sm"
              title="Cria e já salva um goblin 100% aleatório em 1 clique"
            >
              <Zap className="w-4 h-4" />
              Goblin Instantâneo
            </button>

            <button
              type="button"
              onClick={() => {
                setParenteReferencia(null);
                setModoCriacao(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-lime-500 hover:bg-lime-400 text-stone-950 font-extrabold text-xs transition cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Nova Ficha
            </button>

            <div className="h-5 w-px bg-stone-200 dark:bg-stone-800 mx-1 hidden sm:block" />

            <button
              type="button"
              onClick={handleExportarJSON}
              disabled={fichas.length === 0}
              className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-200 dark:border-transparent dark:bg-stone-800 dark:hover:bg-stone-700 disabled:opacity-40 text-stone-700 dark:text-stone-300 cursor-pointer transition"
              title="Exportar backup das fichas (.json)"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-200 dark:border-transparent dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 cursor-pointer transition"
              title="Importar backup (.json)"
            >
              <Upload className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={toggleTema}
              className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-200 dark:border-transparent dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-amber-300 cursor-pointer transition"
              title={tema === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
              aria-label={tema === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
            >
              {tema === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImportarJSON}
              className="hidden"
            />
          </div>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SIDEBAR: BANDO SALVO NO LOCALSTORAGE */}
        <aside className="lg:col-span-3 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-stone-600 dark:text-stone-400 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-lime-600 dark:text-lime-400" />
              Seu Bando ({fichas.length})
            </h2>
            <span className="text-[10px] text-stone-500">Salvo no navegador</span>
          </div>

          {fichas.length === 0 ? (
            <div className="bg-white/80 dark:bg-stone-900/60 border border-dashed border-stone-300 dark:border-stone-800 rounded-2xl p-5 text-center space-y-2">
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Nenhum goblin criado ainda.
              </p>
              <p className="text-[11px] text-stone-500">
                Use o formulário ao lado ou clique em "Goblin Instantâneo".
              </p>
            </div>
          ) : (
            <div className="space-y-2 max-h-[75vh] overflow-y-auto pr-1">
              {fichas.map((f) => {
                const ocup = OCUPACOES.find((o) => o.id === f.ocupacaoId);
                const desc = DESCRITORES.find((d) => d.id === f.descritorId);
                const ativa = !modoCriacao && f.id === fichaAtivaId;
                const morto = f.morto || f.ferimentos > f.atributos.vitalidade;

                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setFichaAtivaId(f.id);
                      setModoCriacao(false);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2 ${
                      ativa
                        ? 'bg-lime-500/15 border-lime-500 text-stone-900 dark:text-stone-100'
                        : morto
                        ? 'bg-red-50 border-red-200 text-stone-600 hover:border-red-300 dark:bg-red-950/15 dark:border-red-900/40 dark:text-stone-400 dark:hover:border-red-700/60'
                        : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300 dark:bg-stone-900 dark:border-stone-800 dark:text-stone-300 dark:hover:border-stone-700'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-sm truncate flex items-center gap-1.5">
                        {morto && (
                          <Skull className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0" />
                        )}
                        <span className={morto ? 'line-through text-stone-400 dark:text-stone-500' : ''}>
                          {f.nome}
                        </span>
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-stone-400 truncate mt-0.5">
                        Nv.{f.nivel} • {ocup?.nome} {desc?.nome}
                      </div>
                    </div>

                    {ativa && (
                      <CheckCircle2 className="w-4 h-4 text-lime-600 dark:text-lime-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* ÁREA CENTRAL: CRIADOR OU FICHA ATIVA */}
        <section className="lg:col-span-9">
          {modoCriacao ? (
            <CharacterCreator
              onSave={handleSalvarNovaFicha}
              onCancel={fichas.length > 0 ? () => setModoCriacao(false) : null}
              parenteDe={parenteReferencia}
            />
          ) : fichaAtiva ? (
            <CharacterSheet
              ficha={fichaAtiva}
              onUpdate={handleAtualizarFicha}
              onDelete={handleExcluirFicha}
              onCriarParente={handleCriarParente}
            />
          ) : null}
        </section>
      </main>
    </div>
  );
}
