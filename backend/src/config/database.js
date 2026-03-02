import { Sequelize } from 'sequelize';
import config from './index.js';

let sequelize;

if (process.env.DATABASE_URL) {
  // Production: Render provides DATABASE_URL
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
    define: {
      underscored: true,
      timestamps: true,
    },
  });
} else {
  // Development: individual config
  sequelize = new Sequelize(
    config.db.name,
    config.db.user,
    config.db.password,
    {
      host: config.db.host,
      port: config.db.port,
      dialect: 'postgres',
      logging: false,
      define: {
        underscored: true,
        timestamps: true,
      },
    }
  );
}

export default sequelize;
