require("dotenv").config();   //.env files inside variables we have created we can access them
const app = require("./src/app");
const connectdb = require("./src/db/db");
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
connectdb();
app.listen(3000, () => {
    console.log("server is running on port 3000");
});