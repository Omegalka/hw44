const express = require('express');
const { getRootRoute } = require('../controllers/rootController');

const router = express.Router();

router.get('/', getRootRoute);

module.exports = router;