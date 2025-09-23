import express from 'express';
import cors from "cors";
import * as bodyParser from "body-parser";
import {dbMiddleware} from "marketing-request-database-lib";

import authRouter from "./routes/auth.router";
import userRouter from "./routes/user.router";

const port = process.env.PORT || 3003;

const app = express();
// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(dbMiddleware({
  host: 'localhost',
  database: 'marketing_request_db',
  port: 3306,
  username: 'marketing_user',
  password: 'MarketingApp25@',
  dialect: "mysql",
  timezone: "-05:00",
}));

// Paths
const BASE_PATH = '/api/v1';

app.use(`${BASE_PATH}/auth`, authRouter);
app.use(`${BASE_PATH}/user`, userRouter);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});