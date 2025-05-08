const Koa = require("koa");
const bodyParser = require("koa-bodyparser");
const logger = require("./middleware/logger");
const config = require("./config/config");
const userRoutes = require("./routes/userRoutes");

const app = new Koa();

// 使用中间件
app.use(logger());
app.use(bodyParser());

// 使用路由
app.use(userRoutes.routes()).use(userRoutes.allowedMethods());

// 启动服务器
app.listen(config.server.port, () => {
  console.log(`Server running on http://localhost:${config.server.port}`);
});
