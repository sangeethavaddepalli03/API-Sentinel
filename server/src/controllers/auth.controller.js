const authService = require('../services/auth.service');
const { setAuthCookie, clearAuthCookie } = require('../services/token.service');

const sendUser = (res, user, status = 200) =>
  res.status(status).json({ success: true, data: { user: user.toPublic() } });

const register = async (req, res) => {
  const user = await authService.register(req.body);
  setAuthCookie(res, user);
  sendUser(res, user, 201);
};

const login = async (req, res) => {
  const user = await authService.login(req.body);
  setAuthCookie(res, user);
  sendUser(res, user);
};

const logout = async (req, res) => {
  req.user.tokenVersion += 1;
  await req.user.save();

  clearAuthCookie(res);
  res.status(204).end();
};

const getProfile = (req, res) => sendUser(res, req.user);

const updateProfile = async (req, res) => {
  req.user.name = req.body.name;
  await req.user.save();
  sendUser(res, req.user);
};

const changePassword = async (req, res) => {
  const user = await authService.changePassword(req.user.id, req.body);
  setAuthCookie(res, user);
  sendUser(res, user);
};

module.exports = {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  changePassword,
};
