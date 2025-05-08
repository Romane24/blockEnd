const Router = require("koa-router");
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/auth");

const router = new Router();

// 添加认证中间件
router.get("/users", authMiddleware, userController.getUsers);
router.get("/users/:id", authMiddleware, userController.getUserById);
router.post("/users", userController.createUser);

module.exports = router;
