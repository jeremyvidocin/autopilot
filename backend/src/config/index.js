import dotenv from 'dotenv';
dotenv.config();

export default {
  port: process.env.PORT || 5001,
  nodeEnv: process.env.NODE_ENV || 'development',
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5434,
    name: process.env.DB_NAME || 'autopilot',
    user: process.env.DB_USER || 'autopilot',
    password: process.env.DB_PASSWORD || 'autopilot123',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'autopilot-secret',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
};
