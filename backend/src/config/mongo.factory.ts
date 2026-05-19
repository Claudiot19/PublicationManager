import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

const logger = new Logger('MongoFactory');
const MEMORY_SCHEME = 'memory://';

export const buildMongoUri = async (config: ConfigService): Promise<string> => {
  const rawUri = config.get<string>('MONGODB_URI') ?? 'mongodb://localhost:27017/publication_manager';

  if (!rawUri.startsWith(MEMORY_SCHEME)) {
    return rawUri;
  }

  const { MongoMemoryServer } = await import('mongodb-memory-server');
  const server = await MongoMemoryServer.create();
  const uri = server.getUri();
  logger.log(`MongoDB en memoria iniciado en ${uri}`);

  const stop = async () => {
    await server.stop();
  };
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
  process.once('beforeExit', stop);

  return uri;
};
