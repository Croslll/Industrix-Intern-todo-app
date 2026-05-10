const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const todoRoutes = require('./routes/todos');
const categoryRoutes = require('./routes/categories');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/todos', todoRoutes);
app.use('/api/categories', categoryRoutes);

const PORT = 3000;
sequelize.authenticate()
  .then(() => {
    console.log('PostgreSQL Database connected!');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch(err => console.error('Connection error:', err));