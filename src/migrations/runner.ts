import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const inMemory = process.env.SQLITE_IN_MEMORY === '1';
const filename = process.env.SQLITE_FILENAME ?? 'data.db';
const db = new Database(inMemory ? ':memory:' : filename);

console.log('Running migrations against', inMemory ? ':memory:' : filename);

db.exec('PRAGMA foreign_keys = ON;');

const migrationsDir = __dirname;
const files = fs.readdirSync(migrationsDir)
    .filter(f => f.endsWith('.sql'))
    .sort();

for (const file of files) {
    console.log(`Applying migration: ${file}`);
    const filePath = path.join(migrationsDir, file);
    const sql = fs.readFileSync(filePath, 'utf-8');
    db.exec(sql);
}

console.log('Migrations applied successfully.');

db.close();
