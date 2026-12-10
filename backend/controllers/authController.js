const User = require("../models/User")
const jwt = require("jsonwebtoken")

// Gera JWT Token
const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: "1h"})
}

// Verifica espaços em branco
const isNotEmptyString = (v) => typeof v === "string" && v.trim().length > 0
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const isHttpUrl = (value) => {
    try{
        const {protocol} = new URL(value)
        return protocol === "http:" || protocol === "https:"
    } catch {
        return false
    }
}

const toPublicUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  profileImgUrl: user.profileImgUrl,
});

// Register User
exports.registerUser = async (req, res, next) => {
  try {
    const { fullName, email, password, profileImgUrl } = req.body ?? {};

    if (![fullName, email, password].every(isNonEmptyString)) {
      return res.status(400).json({ message: "Preencha todos os campos obrigatórios." });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({ message: "E-mail inválido." });
    }
    if (password.length < 8 || Buffer.byteLength(password) > 72) {
      return res.status(400).json({ message: "A senha deve ter entre 8 e 72 caracteres." });
    }
    if (profileImgUrl && !(typeof profileImgUrl === "string" && isHttpUrl(profileImgUrl))) {
      return res.status(400).json({ message: "URL da imagem de perfil inválida." });
    }

    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      profileImgUrl,
    });

    return res.status(201).json({ user: toPublicUser(user), token: generateToken(user._id) });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Este e-mail já está cadastrado." });
    }
    return next(err);
  }
};

// Login
exports.loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};

    if (!isNonEmptyString(email) || !isNonEmptyString(password)) {
      return res.status(400).json({ message: "Preencha todos os campos obrigatórios." });
    }

    // .select("+password") só é necessário se o schema usar `select: false`
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "E-mail ou senha inválidos." });
    }

    return res.status(200).json({ user: toPublicUser(user), token: generateToken(user._id) });
  } catch (err) {
    return next(err);
  }
};

// Get User Info
exports.getUserInfo = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado." });
    }

    return res.status(200).json(user);
  } catch (err) {
    return next(err);
  }
};