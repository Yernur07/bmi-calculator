const express = require('express');
const path = require('path');
const bmiRoutes = require('./routes/bmi');
const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false })); // читает данные формы
app.use('/', bmiRoutes);
app.listen(3000, () => console.log('http://localhost:3000'));