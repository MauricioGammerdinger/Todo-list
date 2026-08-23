const express = require('express');
const router = express.Router();
const db = require('../db');

const STATUS_VALIDOS = ['pendente', 'em_andamento', 'concluida'];

// Criar tarefa
router.post('/', (req, res) => {
  const { titulo, descricao } = req.body;

  if (!titulo || typeof titulo !== 'string' || !titulo.trim()) {
    return res.status(400).json({ erro: 'O campo "titulo" é obrigatório.' });
  }

  const stmt = db.prepare(
    'INSERT INTO tarefas (titulo, descricao) VALUES (?, ?)'
  );
  const info = stmt.run(titulo.trim(), descricao || null);

  const tarefa = db
    .prepare('SELECT * FROM tarefas WHERE id = ?')
    .get(info.lastInsertRowid);

  res.status(201).json(tarefa);
});

// Listar tarefas (aceita ?status=pendente para filtrar)
router.get('/', (req, res) => {
  const { status } = req.query;

  let tarefas;
  if (status) {
    if (!STATUS_VALIDOS.includes(status)) {
      return res.status(400).json({
        erro: `Status inválido. Use um de: ${STATUS_VALIDOS.join(', ')}`,
      });
    }
    tarefas = db
      .prepare('SELECT * FROM tarefas WHERE status = ? ORDER BY id DESC')
      .all(status);
  } else {
    tarefas = db.prepare('SELECT * FROM tarefas ORDER BY id DESC').all();
  }

  res.json(tarefas);
});

// Buscar uma tarefa específica
router.get('/:id', (req, res) => {
  const tarefa = db
    .prepare('SELECT * FROM tarefas WHERE id = ?')
    .get(req.params.id);

  if (!tarefa) {
    return res.status(404).json({ erro: 'Tarefa não encontrada.' });
  }

  res.json(tarefa);
});

// Atualizar status (ou título/descrição) da tarefa
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { titulo, descricao, status } = req.body;

  const tarefaAtual = db.prepare('SELECT * FROM tarefas WHERE id = ?').get(id);
  if (!tarefaAtual) {
    return res.status(404).json({ erro: 'Tarefa não encontrada.' });
  }

  if (status && !STATUS_VALIDOS.includes(status)) {
    return res.status(400).json({
      erro: `Status inválido. Use um de: ${STATUS_VALIDOS.join(', ')}`,
    });
  }

  const novoTitulo = titulo !== undefined ? titulo : tarefaAtual.titulo;
  const novaDescricao =
    descricao !== undefined ? descricao : tarefaAtual.descricao;
  const novoStatus = status !== undefined ? status : tarefaAtual.status;

  db.prepare(
    'UPDATE tarefas SET titulo = ?, descricao = ?, status = ? WHERE id = ?'
  ).run(novoTitulo, novaDescricao, novoStatus, id);

  const tarefaAtualizada = db
    .prepare('SELECT * FROM tarefas WHERE id = ?')
    .get(id);

  res.json(tarefaAtualizada);
});

// Excluir tarefa
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  const tarefa = db.prepare('SELECT * FROM tarefas WHERE id = ?').get(id);
  if (!tarefa) {
    return res.status(404).json({ erro: 'Tarefa não encontrada.' });
  }

  db.prepare('DELETE FROM tarefas WHERE id = ?').run(id);

  res.status(204).send();
});

module.exports = router;
