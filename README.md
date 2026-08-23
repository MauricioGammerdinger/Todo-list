# API de Lista de Tarefas (To-Do List)

CRUD simples de tarefas feito com **Node.js + Express + SQLite (better-sqlite3)**.

## Como rodar

```bash
npm install
npm start
```

A API sobe em `http://localhost:3000`. O banco (`todo.db`) é criado automaticamente na primeira execução.

## Endpoints

| Método | Rota           | Descrição                                              |
|--------|----------------|---------------------------------------------------------|
| POST   | `/tarefas`     | Criar tarefa. Body: `{ "titulo": "...", "descricao": "..." }` |
| GET    | `/tarefas`     | Listar tarefas. Filtro opcional: `?status=pendente`      |
| GET    | `/tarefas/:id` | Buscar uma tarefa específica                             |
| PUT    | `/tarefas/:id` | Atualizar status/título/descrição                        |
| DELETE | `/tarefas/:id` | Excluir tarefa                                           |

Status válidos: `pendente`, `em_andamento`, `concluida`.

## Exemplos (curl)

```bash
# Criar tarefa
curl -X POST http://localhost:3000/tarefas \
  -H "Content-Type: application/json" \
  -d '{"titulo": "Estudar Spring Boot", "descricao": "Capítulo 3"}'

# Listar tarefas
curl http://localhost:3000/tarefas

# Atualizar status
curl -X PUT http://localhost:3000/tarefas/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "concluida"}'

# Excluir tarefa
curl -X DELETE http://localhost:3000/tarefas/1
```
