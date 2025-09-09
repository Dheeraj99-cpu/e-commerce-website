require("dotenv").config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
console.log("JWT_SECRET:", process.env.JWT_SECRET); // 👈 Debug here


const authRoutes = require("./routes/user.routes");
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const adminRoutes = require("./routes/Admin.routes");
const orderRoutes = require("./routes/order.routes");
const connectDB = require("./config/db/db.connect");
const cors = require("cors");
const productRoutes = require("./routes/products.routes");
const filesRoutes= require("./routes/files.routes");
const adminAuthRoutes = require("./routes/Admin.routes");
const getAllUsers = require ("./routes/Admin.routes")
const userRoutes = require ("./app/user/user-controller/user.controller")
connectDB();


var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors("*"))
// routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/products", productRoutes);
app.use("/files",filesRoutes);
app.use("/api/admin", adminAuthRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/orders", orderRoutes);




// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});


module.exports = app;
