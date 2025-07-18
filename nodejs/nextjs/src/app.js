const express = require('express');
const cors = require('cors');
const userRouter = require('./routes/userRouters');


const app = express();

//middleware
app.use(cors());
app.use(express.json());

//routers
app.use('/api/users', userRouter)

module.exports = app;


