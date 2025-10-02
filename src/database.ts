import dotenv from 'dotenv';
import { Pool } from 'pg';


dotenv.config();

const {
  ENV = 'dev',
  POSTGRES_HOST,
  POSTGRES_PORT = '5432',
  POSTGRES_DB,
  POSTGRES_DB_TEST,
  POSTGRES_USER,
  POSTGRES_PASSWORD,
} = process.env;

const isTest = ENV === 'test';

export const pool = new Pool({
  host: POSTGRES_HOST,
  port: Number(POSTGRES_PORT),
  database: isTest ? POSTGRES_DB_TEST : POSTGRES_DB,
  user: POSTGRES_USER,
  password: POSTGRES_PASSWORD
});


export default pool;