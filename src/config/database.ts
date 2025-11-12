import mysql, { Pool } from 'mysql2/promise';
import dontenv from 'dotenv';
import { config } from './config';
import e from 'express';



dontenv.config();

const pool: Pool = mysql.createPool({
    host: config.database.db_host,
    user: config.database.db_user,
    password: config.database.db_password,
    database: config.database.db_name,
    port: parseInt(config.database.db_port || "3306"),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0
})

export const textConnection = async (): Promise<void> => {
    try {
        const connection = await pool.getConnection();
        console.log('✅ MySQL Database Connected Successfully!');
        console.log(`📊 Connected to database: ${process.env.DB_NAME}`);
        connection.release(); // Release connection back to pool
    } catch (error) {
        if (error instanceof Error) {
            if (error.message.includes('ECONNREFUSED')) {
                console.error('💡 Is MySQL server running? Check if MySQL is started.');
            } else if (error.message.includes('Access denied')) {
                console.error('💡 Check your username and password in .env file');
            } else if (error.message.includes('Unknown database')) {
                console.error('💡 Database does not exist. Create it first with:');
                console.error('   CREATE DATABASE todo_db;');
            }
        }
        console.error("❌ RAW ERROR OBJECT:", error);
        console.error("❌ ERROR MESSAGE:", (error as any).message);
        console.error("❌ ERROR STACK:", (error as any).stack);

        process.exit(1);
    }
};


export default pool;