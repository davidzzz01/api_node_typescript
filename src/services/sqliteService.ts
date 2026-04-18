import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const inMemory = process.env.SQLITE_IN_MEMORY === '1';
const filename = process.env.SQLITE_FILENAME ?? 'data.db';

const db = new Database(inMemory ? ':memory:' : filename);
db.exec('PRAGMA foreign_keys = ON;');

if (process.env.MIGRATE_ON_START === '1') {
    const migrationsDir = path.join(__dirname, '../migrations');
    if (fs.existsSync(migrationsDir)) {
        const files = fs.readdirSync(migrationsDir)
            .filter(f => f.endsWith('.sql'))
            .sort();
        for (const file of files) {
            const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf-8');
            db.exec(sql);
        }
    }
}

export default db;
