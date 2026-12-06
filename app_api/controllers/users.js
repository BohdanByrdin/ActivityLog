const mongoose = require('mongoose');
const User = mongoose.model('User');

/* POST /api/register
   body: name, email, password, confirmPassword */
const register = async function (req, res) {
  const { name, email, password, confirmPassword } = req.body;

  if (!name || !email || !password) {
    return res
        .status(400)
        .json({ message: "All fields required: name, email, password" });
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    return res
        .status(400)
        .json({ message: "Passwords do not match" });
  }

  try {
    // passport-local-mongoose stores a salted hash, never the password
    const user = await User.register(new User({ name, email }), password);
    res
        .status(201)
        .json({ _id: user._id, name: user.name, email: user.email });
  } catch (err) {
    if (err.name === 'UserExistsError' || err.code === 11000) {
      return res
          .status(409)
          .json({ message: "Email already registered" });
    }
    res
        .status(400)
        .json({ message: "Error creating user", error: err.message });
  }
};

/* POST /api/login
   body: email, password */
const login = async function (req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
        .status(400)
        .json({ message: "All fields required: email, password" });
  }

  try {
    const { user } = await User.authenticate()(email, password);
    if (!user) {
      return res
          .status(401)
          .json({ message: "Incorrect email or password" });
    }
    res
        .status(200)
        .json({ _id: user._id, name: user.name, email: user.email });
  } catch (err) {
    res
        .status(500)
        .json({ message: "Error logging in", error: err.message });
  }
};

module.exports = {
  register,
  login
};