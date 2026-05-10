const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Category = require('./Category');

const Todo = sequelize.define('Todo', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  completed: { type: DataTypes.BOOLEAN, defaultValue: false },
  priority: { type: DataTypes.STRING, defaultValue: 'medium' },
  due_date: { type: DataTypes.DATE },
}, {
  tableName: 'todos',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

Todo.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });
Category.hasMany(Todo, { foreignKey: 'category_id' });

module.exports = Todo;