const router = require('express').Router();
const Task = require('../models/task.model');
const { auth, permit } = require('../middleware/auth.middleware');
const { createTaskSchema, updateTaskSchema } = require('../validators/task.validators');

// POST /api/tasks  (create)
router.post('/', auth, async (req, res) => {
  try {
    const { error, value } = createTaskSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const task = new Task({ ...value, createdBy: req.user._id });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/tasks  (user: own tasks, admin: all tasks)
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;

    const query = {};
    if (req.user.role === 'user') {
      query.createdBy = req.user._id;
    }
    if (status) query.status = status;
    if (search) query.title = { $regex: search, $options: 'i' };

    const tasks = await Task.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('createdBy', 'name email role');

    const total = await Task.countDocuments(query);

    res.json({
      data: tasks,
      pagination: { page: Number(page), limit: Number(limit), total },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/tasks/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate(
      'createdBy',
      'name email role'
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (req.user.role !== 'admin' && task.createdBy._id.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Forbidden' });

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/tasks/:id (user: own only, admin: any)
router.put('/:id', auth, async (req, res) => {
  try {
    const { error, value } = updateTaskSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Forbidden' });

    Object.assign(task, value);
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/tasks/:id (user: own, admin: any)
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Forbidden' });

    await task.deleteOne();
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;
