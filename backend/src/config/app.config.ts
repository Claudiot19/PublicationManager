export interface AppConfig {
  mongoUri: string;
  port: number;
  frontendUrl: string;
}

export const loadAppConfig = (): AppConfig => ({
  mongoUri: process.env.MONGODB_URI ?? 'mongodb://localhost:27017/publication_manager',
  port: Number(process.env.PORT ?? 3000),
  frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:5173',
});
