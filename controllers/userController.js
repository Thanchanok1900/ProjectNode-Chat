// controllers/userController.js
const fs = require('fs');
const path = require('path');

const usersFilePath = path.join(__dirname, '../data/users.json');

const getUsers = () => {
  try {
    const usersData = fs.readFileSync(usersFilePath, 'utf8');
    return JSON.parse(usersData);
  } catch (error) {
    return [];
  }
};

const saveUsers = (users) => {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf8');
};

// --- GET /api/users/me ---
exports.getMe = (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.id === req.user.id); // Get user info from the token's ID

  if (!user) {
    return res.status(404).json({ msg: 'User not found' });
  }

  res.json({ user });
};

// --- PUT /api/users/:id ---
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { username, password, sourceLang } = req.body;
  const users = getUsers();
  const index = users.findIndex(u => u.id === parseInt(id));

  // Check if the user exists and if the ID in the URL matches the user's ID from the token
  if (index === -1 || users[index].id !== req.user.id) {
    return res.status(401).json({ msg: 'Unauthorized or user not found' });
  }

  // Update user information
  users[index].username = username || users[index].username;
  users[index].password = password || users[index].password;
  users[index].sourceLang = sourceLang || users[index].sourceLang;

  saveUsers(users);
  res.json({ msg: 'User updated successfully' });
};

// --- DELETE /api/users/:id ---
exports.deleteUser = (req, res) => {
  const { id } = req.params;
  const users = getUsers();
  const index = users.findIndex(u => u.id === parseInt(id));

  // Check if the user exists and if the ID in the URL matches the user's ID from the token
  if (index === -1 || users[index].id !== req.user.id) {
    return res.status(401).json({ msg: 'Unauthorized or user not found' });
  }

  // Remove user from the array
  users.splice(index, 1);
  saveUsers(users);
  res.json({ msg: 'User deleted successfully' });
};