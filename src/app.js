const express = require("express");
require("dotenv").config({ quiet: true });
const cookieParser = require("cookie-parser");
const { errorHandler, notFound } = require("./middlewares/error.middleware");
const requestLogger = require("./middlewares/logger.middleware");
const limiter = require("./middlewares/rateLimit.middleware");
const AppSuccess = require("./middlewares/success.middleware");


const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(requestLogger);
app.use(limiter);

const userRoutes = require("./modules/user/user.routes");
const developerRoutes = require("./modules/developmentRoutes/development.routes");
app.use("/api/users", userRoutes);
app.use("/api", developerRoutes);



app.all(/.*/, notFound);

app.use(AppSuccess);

app.use(errorHandler);

module.exports = app;