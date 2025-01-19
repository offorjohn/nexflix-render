// auth.controller.js

// Define your controller functions
async function signup(req, res) {
  res.send("Signup route");
}

async function login(req, res) {
  res.send("Login route");
}

async function logout(req, res) {
  res.send("Logout route");
}

// Export the functions
module.exports = {
  signup,
  login,
  logout
};