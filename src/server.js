require("dotenv").config();
const App = require("./app");

const app = new App();
app.start({ port: process.env.PORT });
