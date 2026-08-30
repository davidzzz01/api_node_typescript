import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import type Database from 'better-sqlite3';

export const MIGRATIONS_DIR = path.resolve(__dirname, '../../migrations');

interface AppliedMigration {
    name: string;
    checksum: string;
}

export function runMigrations(db: Database.Database): string[] {
    db.exec(`CREATE TABLE IF NOT EXISTS schema_migrations (
        name TEXT PRIMARY KEY,
        checksum TEXT NOT NULL,
        applied_at TEXT NOT NULL
    )`);

    const applied = new Map(
        db.prepare<[], AppliedMigration>('SELECT name, checksum FROM schema_migrations')
            .all()
            .map(row => [row.name, row.checksum])
    );

    const record = db.prepare('INSERT INTO schema_migrations VALUES (?, ?, ?)');
    const files = fs.readdirSync(MIGRATIONS_DIR).filter(f => f.endsWith('.sql')).sort();
    const ran: string[] = [];

    for (const file of files) {
        const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), 'utf-8');
        const checksum = createHash('sha256').update(sql).digest('hex');
        const previous = applied.get(file);

        if (previous === checksum) continue;
        if (previous) {
            throw new Error(`Migration ${file} changed after being applied`);
        }

        db.transaction(() => {
            db.exec(sql);
            record.run(file, checksum, new Date().toISOString());
        })();

        ran.push(file);
    }

    return ran;
}
