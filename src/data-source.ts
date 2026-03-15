import 'reflect-metadata';
import * as dotenv from 'dotenv'
import { DataSource } from 'typeorm';
import { User } from './entities/User.ts';

dotenv.config()

// Configuração da fonte de dados
export const AppDataSource = new DataSource({
    type: 'postgres',
    url: process.env.DATABASE_URL!,
    ssl: process.env.DB_SSL === 'true',
    synchronize: false,
    logging: true,
    entities: [User],
    migrations: ['src/migrations/**/*.ts'],
});
