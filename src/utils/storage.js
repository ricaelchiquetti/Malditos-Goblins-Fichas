const STORAGE_KEY = 'malditos_goblins_3e_fichas_v1';

export function carregarFichas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Erro ao ler localStorage:', err);
    return [];
  }
}

export function salvarTodasFichas(fichas) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fichas));
  } catch (err) {
    console.error('Erro ao salvar no localStorage:', err);
  }
}

export function salvarFicha(ficha) {
  const atuais = carregarFichas();
  const idx = atuais.findIndex((f) => f.id === ficha.id);
  if (idx >= 0) {
    atuais[idx] = ficha;
  } else {
    atuais.unshift(ficha);
  }
  salvarTodasFichas(atuais);
  return atuais;
}

export function excluirFicha(id) {
  const atuais = carregarFichas().filter((f) => f.id !== id);
  salvarTodasFichas(atuais);
  return atuais;
}
