const jwt = require("jsonwebtoken");
const config = require("../config/config");

module.exports = async (ctx, next) => {
  const token = ctx.headers["authorization"]?.split(" ")[1];
  if (!token) {
    ctx.status = 401;
    ctx.body = { message: "请先登录" };
    return;
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    ctx.state.user = decoded;
    await next();
  } catch (err) {
    ctx.status = 401;
    ctx.body = { message: "Invalid or expired token" };
  }
};
