const express = require('express');
const bookController = require('../controllers/bookController');

const router = express.Router();

router.get('/books', (req, res, next) => bookController.index(req, res, next));
router.post('/books', (req, res, next) => bookController.store(req, res, next));
router.post('/books/:id/vote', (req, res, next) => bookController.vote(req, res, next));

module.exports = router;
