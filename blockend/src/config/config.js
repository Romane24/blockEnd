module.exports = {
  server: {
    port: process.env.PORT || 3000,
  },
  db: {
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "password",
    database: process.env.DB_NAME || "koa_app",
  },
  jwtSecret: process.env.JWT_SECRET || "your-secret-key",
};
