// file: server.js
const express = require('express');
const app = express();
const expressLayouts = require('express-ejs-layouts');
const mongoose = require('mongoose');

const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
app.use(expressLayouts);
app.use(express.static(__dirname + '/public'));
app.set('layout', 'layouts/layout');

mongoose.connect(process.env.DATABASE_URL, {
  useNewUrlParser: true})

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

app.listen(process.env.PORT||3000, () => {
  console.log('Server is running on http://localhost:3000');
});