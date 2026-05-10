const express = require('express');

const rootRoutes = require('./routes/rootRoutes');
const usersRoutes = require('./routes/usersRoutes');
const articlesRoutes = require('./routes/articlesRoutes');

const app = express();

app.use(express.json());

app.use('/', rootRoutes);
app.use('/users', usersRoutes);
app.use('/articles', articlesRoutes);

module.exports = app;