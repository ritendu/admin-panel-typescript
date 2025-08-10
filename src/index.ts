// src/index.ts

import express, { Request, Response, NextFunction } from 'express';
import { MongooseConnection } from './utils/MongooseConnection';
import { Logger } from './utils/Logger';
import { EnvValidator } from './utils/EnvValidator';

const app = express();
const logger = Logger.getInstance();


async function bootstrap(){
  EnvValidator.validateEnv(); // Validate environment variables  
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/mydatabase'; // Replace with your MongoDB URI  
  await MongooseConnection.getInstance().connect(mongoUri);
  app.use(express.json());
//   app.use('/api', routes);

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    logger.log(`Server running on port ${PORT}`);
  });
}

bootstrap().catch(error => {
  logger.log(`Error during bootstrap: ${error}`);
  process.exit(1);
});