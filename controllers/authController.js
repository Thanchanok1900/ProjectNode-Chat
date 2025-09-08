// controllers/authController.js
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

const usersFilePath = path.join(__dirname, '../data/users.json');

// --- Helper functions (same as before) ---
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

// --- Register Controller ---
exports.register = async (req, res) => {
  const { username, password, sourceLang } = req.body; // <-- เพิ่ม sourceLang เข้ามาตรงนี้
  const users = getUsers();

  const userExists = users.some(user => user.username === username);
  if (userExists) {
    return res.status(400).json({ error: 'Username already exists' });
  }

  try {
    const maxId = users.length > 0 ? Math.max(...users.map(user => user.id)) : 0;
    const newId = maxId + 1;

    const newUser = {
      id: newId,
      username,
      password: password,
      sourceLang, // <-- เพิ่ม sourceLang เข้าไปในอ็อบเจกต์ผู้ใช้
    };
    users.push(newUser);
    saveUsers(users);
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// --- Login Controller (no change needed here) ---
exports.login = async (req, res) => {
  const { username, password } = req.body;
  const users = getUsers();

  const user = users.find(user => user.username === username);
  if (!user) {
    return res.status(400).json({ error: 'Invalid credentials' });
  }

  if (password !== user.password) {
    return res.status(400).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: '1h',
  });

  res.status(200).json({ token });
};

// --- Logout Controller (no change needed here) ---
exports.logout = (req, res) => {
  res.status(200).json({ message: 'Logged out successfully' });
};