const express = require('express');
const tarefasRouter = require('./routes/tarefas');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de Lista de Tarefas (To-Do List)',
    endpoints: {
      'POST /tarefas': 'Criar tarefa (body: { titulo, descricao })',
      'GET /tarefas': 'Listar tarefas (opcional: ?status=pendente|em_andamento|concluida)',
      'GET /tarefas/:id': 'Buscar uma tarefa específica',
      'PUT /tarefas/:id': 'Atualizar tarefa (body: { titulo?, descricao?, status? })',
      'DELETE /tarefas/:id': 'Excluir tarefa',
    },
  });
});

app.use('/tarefas', tarefasRouter);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
