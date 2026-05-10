const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const Todo = require('../models/Todo');
const Category = require('../models/Category');

router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';

    const { count, rows } = await Todo.findAndCountAll({
      where: { title: { [Op.iLike]: `%${search}%` } },
      include: [{ model: Category, as: 'category' }],
      limit: limit, offset: offset,
      order: [['created_at', 'DESC']]
    });

    res.json({
      data: rows,
      pagination: { current_page: page, per_page: limit, total: count, total_pages: Math.ceil(count / limit) }
    });
  } catch (error) { res.status(500).json({ error: error.message }); }
});

router.post('/', async (req, res) => {
  try {
    const todo = await Todo.create(req.body);
    res.status(201).json(todo);
  } catch (error) { res.status(400).json({ error: error.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Not found' });
    await todo.update(req.body);
    res.json(todo);
  } catch (error) { res.status(400).json({ error: error.message }); }
});

router.patch('/:id/complete', async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Not found' });
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
  } catch (error) { res.status(500).json({ error: error.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Todo.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ error: 'Not found' });
    res.status(204).send();
  } catch (error) { res.status(500).json({ error: error.message }); }
});

module.exports = router;