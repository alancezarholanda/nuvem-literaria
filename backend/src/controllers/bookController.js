const bookService = require('../services/bookService');

class BookController {
  async index(req, res, next) {
    try {
      const books = await bookService.listBooks();
      res.json(books);
    } catch (error) {
      next(error);
    }
  }

  async store(req, res, next) {
    try {
      const book = await bookService.createBook(req.body);
      res.status(201).json(book);
    } catch (error) {
      next(error);
    }
  }

  async vote(req, res, next) {
    try {
      const book = await bookService.voteBook(req.params.id);
      res.json(book);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new BookController();
