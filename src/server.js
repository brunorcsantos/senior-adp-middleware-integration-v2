require("dotenv").config();
require("./libs/log/console-timestamp.js");
const App = require("./app");

const app = new App();
app.start({ port: process.env.PORT });
