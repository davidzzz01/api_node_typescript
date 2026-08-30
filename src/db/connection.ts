import Database from 'better-sqlite3';

export function createDatabase(): Database.Database {
    const filename = process.env.SQLITE_IN_MEMORY === '1'
        ? ':memory:'
        : (process.env.SQLITE_FILENAME ?? 'data.db');

    const db = new Database(filename);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    return db;
}
