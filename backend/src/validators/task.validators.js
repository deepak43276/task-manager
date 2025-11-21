const Joi = require('joi');

const createTaskSchema = Joi.object({
  title: Joi.string().min(1).max(100).required(),
  description: Joi.string().allow(''),
  status: Joi.string().valid('pending', 'in-progress', 'completed').optional(),
});

const updateTaskSchema = Joi.object({
  title: Joi.string().min(1).max(100).optional(),
  description: Joi.string().allow('').optional(),
  status: Joi.string().valid('pending', 'in-progress', 'completed').optional(),
});

module.exports = { createTaskSchema, updateTaskSchema };
