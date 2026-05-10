const express = require('express');

const {
  getArticles,
  postArticles,
  getArticleById,
  putArticleById,
  deleteArticleById,
} = require('../controllers/articlesController');

const router = express.Router();

router.get('/', getArticles);
router.post('/', postArticles);

router.get('/:articleId', getArticleById);
router.put('/:articleId', putArticleById);
router.delete('/:articleId', deleteArticleById);

module.exports = router;