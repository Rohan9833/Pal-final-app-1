import dotenv from 'dotenv';

dotenv.config();

for (const key of ['MONGODB_URI']) {
  if (!process.env[key]) throw new Error(`Missing required environment variable: ${key}`);
}

const allowedOrigins = (process.env.CORS_ORIGINS || process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGODB_URI,
  allowedOrigins,
};
