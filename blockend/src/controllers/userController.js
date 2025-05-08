const userService = require("../services/userService");

module.exports = {
  async getUsers(ctx) {
    const users = await userService.getAllUsers();
    ctx.body = { users };
  },

  async getUserById(ctx) {
    const { id } = ctx.params;
    const user = await userService.getUserById(id);
    if (!user) {
      ctx.status = 404;
      ctx.body = { message: "User not found" };
    } else {
      ctx.body = { user };
    }
  },

  async createUser(ctx) {
    const newUser = ctx.request.body;
    const createdUser = await userService.createUser(newUser);
    ctx.status = 201;
    ctx.body = { createdUser };
  },
};
