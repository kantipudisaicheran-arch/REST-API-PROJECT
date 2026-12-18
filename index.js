const express = require("express");

const { connectMongoDb } = require('./connection');

const { logReqRes }  = require("./middleware/index");

const userRouter = require("./routes/user");

const { convertProcessSignalToExitCode } = require('util');

const app = express();
const PORT = 8000;

// CONNECTING NODE.JS + MONGODB
connectMongoDb("mongodb://127.0.0.1:27017/tutorial")
   .then(() => console.log("MongoDB Connected!"));


// MIDDLEWARE PLUGIN
app.use(express.urlencoded({extended: false}));
app.use(express.json());

app.use( logReqRes("log.txt") );


// ROUTES(routes/user.js)
app.use("/api/users", userRouter);

app.listen(PORT,() => console.log(`SERVER IS STARTED AT PORT: ${PORT}`));

