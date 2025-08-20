// file: server.js
if(process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}
// file: server.js
const express = require('express');
const app = express();
const expressLayouts = require('express-ejs-layouts');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');


const PORT = process.env.PORT || 3000;

const indexRouter = require('./routes/index');
const authorsRouter = require('./routes/authors');

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
app.use(expressLayouts);
app.use(express.static(__dirname + '/public'));
app.set('layout', 'layouts/layout');
app.use(bodyParser.urlencoded({ limit: '10mb', extended: false }));



app.use('/', indexRouter);
app.use('/authors', authorsRouter);

console.log(process.env.DATABASE_URL);

mongoose.connect(process.env.DATABASE_URL, {
  useNewUrlParser: true})

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});



app.listen(process.env.PORT||3000, () => {
  console.log('Server is running on http://localhost:3000');
});