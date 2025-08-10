import mongoose from 'mongoose';
import { Logger } from './Logger';

export class MongooseConnection {
  private static instance: MongooseConnection;
  private logger = Logger.getInstance();

  private constructor() {}

  public static getInstance(): MongooseConnection {
    if (!MongooseConnection.instance) {
      MongooseConnection.instance = new MongooseConnection();
    }
    return MongooseConnection.instance;
  }

  public async connect(uri: string) {
    try {
      await mongoose.connect(uri);
      this.logger.log('MongoDB connected successfully');
    } catch (error) {
      this.logger.log(`MongoDB connection error: ${error}`);
      process.exit(1);
    }
  }
}
