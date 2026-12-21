const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));
app.use('/api/students', require('./route/studentroute'));
app.listen(3000,()=>{
  console.log("server running on 3000")
});
