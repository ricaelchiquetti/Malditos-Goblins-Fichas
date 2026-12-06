# 👺 Malditos Goblins RPG — Criador de Fichas (3ª Edição)

Aplicação web feita em **React + Vite + Tailwind CSS v4** para criar, sortear e gerenciar fichas de personagens do RPG **Malditos Goblins (3ª Edição)**, de Tiago Junges (Coisinha Verde).

---

## ✨ O que o sistema automatiza

- **Tabela de Nomes (6x6):** Permite escolher da lista oficial, digitar um nome personalizado ou sortear 2d6 (incluindo as regras especiais *"Última coisa que comeu"* e *"Inverta seu nome"*).
- **Ocupações & Descritores:** Cálculo automático de todos os atributos (`Combate`, `Habilidade`, `Noção`, `Vitalidade`) partindo da base `2` e aplicando os modificadores de Ocupação e Descritor (com seletor dinâmico de atributo `+1` quando o descritor é **Supimpa**).
- **Equipamentos Iniciais:** Filtra automaticamente os 3 kits de equipamento permitidos pela ocupação escolhida e preenche os detalhes técnicos de cada arma, proteção e item especial (dados de bônus, alcance, munição, durabilidade e regras especiais).
- **Grimório do Bruxo:** Ao escolher **Bruxo**, libera a seleção de 3 magias da lista oficial (`Fogo`, `Gelo`, `Troca`, `Morte`, `Relâmpago`, `Cura`, `Planta`) com exibição completa das tabelas de efeitos por Hits (`0`, `1`, `2`, `3+`).
- **Características Distintas (34 opções):** Lista completa com descrição das regras e suporte automático para *"Role 2 vezes"* (permitindo acumular duas características distintas).
- **Progressão e Mesa:** Controle de Ferimentos vs. Vitalidade (com aviso automático de morte), controle de Nível (`1` a `4`) desbloqueando Técnicas da classe (e aviso de explosão de alegria no Nível 4!), além de **Parente Vingador** (cria rapidamente um irmão/primo/tio quando o goblin atual morre).
- **Persistência no `localStorage`:** Salva todas as fichas automaticamente no navegador, com suporte a exportar e importar backup em `.json`.

---

## 🚀 Como rodar o projeto

```bash
npm install
npm run dev
```

Depois acesse `http://localhost:5173` no seu navegador.
