import { readDb, writeDb } from '../config/db.js';

export const registerUser = (req, res) => {
  try {
    const { name, username, password } = req.body;

    if (!name || !username || !password) {
      return res.status(400).json({ success: false, message: "Name, username, and password are required." });
    }

    const trimmedUser = username.trim().toLowerCase();
    const db = readDb();

    const existingUser = db.users.find(u => u.username.toLowerCase() === trimmedUser);
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists! Please log in instead." });
    }

    const newUser = {
      id: `usr_${Date.now()}`,
      name: name.trim(),
      username: username.trim(),
      password: password.trim(),
      role: trimmedUser === 'admin' ? 'admin' : 'user',
      createdAt: new Date().toISOString()
    };

    db.users.push(newUser);
    writeDb(db);

    const userPayload = {
      id: newUser.id,
      name: newUser.name,
      username: newUser.username,
      role: newUser.role,
      token: `token_${newUser.id}_${Date.now()}`
    };

    return res.status(201).json({
      success: true,
      message: "Account registered successfully!",
      user: userPayload
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const loginUser = (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: "Username and password are required." });
    }

    const trimmedUser = username.trim().toLowerCase();
    const db = readDb();

    const user = db.users.find(u => u.username.toLowerCase() === trimmedUser);

    if (!user) {
      // Auto register for demo seamless experience if not registered
      const newUser = {
        id: `usr_${Date.now()}`,
        name: username.trim(),
        username: username.trim(),
        password: password.trim(),
        role: trimmedUser === 'admin' ? 'admin' : 'user',
        createdAt: new Date().toISOString()
      };
      db.users.push(newUser);
      writeDb(db);

      return res.status(200).json({
        success: true,
        message: "Logged in successfully!",
        user: {
          id: newUser.id,
          name: newUser.name,
          username: newUser.username,
          role: newUser.role,
          token: `token_${newUser.id}_${Date.now()}`
        }
      });
    }

    if (user.password !== password.trim()) {
      return res.status(401).json({ success: false, message: "Incorrect password. Please try again." });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful!",
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        role: user.role,
        token: `token_${user.id}_${Date.now()}`
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getUsers = (req, res) => {
  try {
    const db = readDb();
    const users = db.users.map(({ password, ...u }) => u);
    return res.json({ success: true, count: users.length, users });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
