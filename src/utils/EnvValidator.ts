import Joi from 'joi';

const envSchema = Joi.object({
  PORT: Joi.number().default(3000),
  MONGO_URI: Joi.string().uri().required()
}).unknown(true); // allow other env vars

export class EnvValidator {
  public static validateEnv(): void {
    const { error, value } = envSchema.validate(process.env, { abortEarly: false });
    if (error) {
      console.error('❌ Environment validation error(s):');
      error.details.forEach(err => {
        console.error(`  - ${err.message}`);
      });
      process.exit(1);
    }

    // Assign validated values back to process.env
    Object.assign(process.env, value);
  }
}
