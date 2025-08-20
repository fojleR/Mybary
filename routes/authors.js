// file: routes/authors.js
const express = require('express');
const router = express.Router();
const Author = require('../models/author');
const e = require('express');

router.get('/', async(req, res) => {
  const searchOptions = {};
  if(req.query.search != null && req.query.search !== '') {
    searchOptions.name = new RegExp(req.query.search, 'i'); // 'i' for case-insensitive
  }
  const authors = await Author.find(searchOptions);
  console.log(searchOptions);
  // console.log(authors);
  res.render('authors/index', {
    authors: authors, search: searchOptions.name})
});

router.get('/new', (req, res) => {
  // Render the form to create a new author
  res.render('authors/new', {author: new Author()});
});

router.post('/', async(req, res) => {
    const name = req.body.name;
    const author = new Author({
        name: name
    });
    try {
        const newAuthor = await author.save();
        console.log(newAuthor);
        res.redirect('authors');
    } catch (err) {
        console.error(err);
        res.render('authors/new', {author: author, errorMessage: 'Error creating Author'});
    }
});

module.exports = router;