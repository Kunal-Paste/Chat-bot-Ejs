require('dotenv').config();
const express = require('express');
const indexRoute = require('./routes/index.routes')
const authRoutes = require('./routes/auth.routes')
const cookieParser = require('cookie-parser');

const app = express();

// app.set('view engine', 'ejs');
// app.use(express.static('public'));

// filepath: d:\Chatgpt-Clone\BackEnd\src\app.js
// ...existing code...
const path = require('path');
app.use(express.static(path.join(__dirname, '../public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));
// ...existing code...

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use('/',indexRoute);
app.use('/auth', authRoutes);


module.exports = app;