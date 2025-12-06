const { signToken } = require('../utils/jwt');


const VALID_USERNAME = 'Owen';
const VALID_PASSWORD = 'Owen';

const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: 'Username and password are required.' });
  }

  if (username !== VALID_USERNAME || password !== VALID_PASSWORD) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const token = signToken({ username: VALID_USERNAME });

  return res.json({
    token,
    user: {
      username: VALID_USERNAME,
    },
  });
};

module.exports = {
  login,
};
