# TaskFlow

Aplicação frontend local inspirada nas telas fornecidas para o projeto TaskFlow.

## O que a aplicação cobre

- Tela de autenticação com:
  - login por email e senha;
  - botões de Google e SSO;
  - alternância de visibilidade de senha;
  - checkbox de lembrança;
  - ação de recuperação de senha simulada.
- Dashboard gerencial com:
  - cards de métricas;
  - gráfico de produtividade;
  - atividade recente;
  - snapshot da equipe;
  - ações rápidas.
- Quadro de tarefas com:
  - colunas de backlog, andamento e concluídas;
  - cartões clicáveis;
  - busca local;
  - filtros simulados;
  - criação de tarefa via modal.
- Tela de detalhe da tarefa com:
  - status;
  - deadline;
  - descrição;
  - assignees;
  - feedback do gerente;
  - comentários;
  - salvamento local em memória.
- Tela de edição da tarefa com:
  - alteração de nome, data, prioridade e descrição;
  - manipulação de assignees;
  - arquivamento e salvamento.
- Versões mobile simplificadas para dashboard e lista de tarefas.

## Regras de funcionamento

- A navegação é feita por `hash` na URL.
- As interações de campos e botões são tratadas em `app.js`.
- Os dados são mantidos em memória durante a sessão; ao recarregar a página, o estado volta ao início.

## Como executar

1. Abra um terminal na raiz do projeto.
2. Execute:

```bash
npm start
```

3. Acesse:

```text
http://127.0.0.1:3000
```

## Estrutura

- `index.html` - ponto de entrada.
- `styles.css` - estilos da interface.
- `app.js` - estado, rotas e comportamento dos campos.
- `server.js` - servidor local simples.

## Observação

As telas foram implementadas como uma SPA estática para atender ao requisito de rodar localmente sem dependências externas.

