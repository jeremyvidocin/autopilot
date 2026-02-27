import { verifyToken } from '../utils/jwt.js';
import { User } from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';

export async function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      throw ApiError.unauthorized('Token manquant');
    }

    const token = header.split(' ')[1];
    const decoded = verifyToken(token);

    const user = await User.findByPk(decoded.userId);
    if (!user) throw ApiError.unauthorized('Utilisateur invalide');

    req.user = { id: user.id, email: user.email };
    next();
  } catch (err) {
    next(err.status ? err : ApiError.unauthorized('Token invalide'));
  }
}
