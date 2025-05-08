const users = []; // 模拟数据库

module.exports = {
  async getAllUsers() {
    return users;
  },

  async getUserById(id) {
    return users.find((user) => user.id === parseInt(id));
  },

  async createUser(newUser) {
    newUser.id = users.length + 1;
    users.push(newUser);
    return newUser;
  },
};
