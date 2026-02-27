import { User } from '../models/index.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { generateToken } from '../utils/jwt.js';
import { ApiError } from '../utils/ApiError.js';

export const authService = {
  async register({ email, password, first_name, last_name }) {
    const existing = await User.findOne({ where: { email } });
    if (existing) throw ApiError.conflict('Email déjà utilisé');

    const hashed = await hashPassword(password);
    const user = await User.create({ email, password: hashed, first_name, last_name });
    const token = generateToken(user.id);

    return {
      token,
      user: { id: user.id, email: user.email, first_name: user.first_name, last_name: user.last_name },
    };
  },

  async login(email, password) {
    const user = await User.findOne({ where: { email } });
    if (!user) throw ApiError.unauthorized('Email ou mot de passe incorrect');

    const valid = await comparePassword(password, user.password);
    if (!valid) throw ApiError.unauthorized('Email ou mot de passe incorrect');

    const token = generateToken(user.id);

    return {
      token,
      user: { id: user.id, email: user.email, first_name: user.first_name, last_name: user.last_name },
    };
  },

  async getProfile(userId) {
    const user = await User.findByPk(userId, {
      attributes: { exclude: ['password'] },
    });
    if (!user) throw ApiError.notFound('Utilisateur introuvable');
    return user;
  },
};
