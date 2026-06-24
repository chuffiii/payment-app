const express = require("express");
const rootRouter = require("./routes/index");
const jwt = require('jsonwebtoken');
const JWT_SECRET = require("./config");
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/v1', rootRouter);

app.listen(3000);