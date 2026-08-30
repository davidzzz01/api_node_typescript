import { createDatabase } from './connection';
import { runMigrations, MIGRATIONS_DIR } from './migrator';

const db = createDatabase();

console.log(`Running migrations from ${MIGRATIONS_DIR}`);
const ran = runMigrations(db);
console.log(ran.length ? `Applied ${ran.length}: ${ran.join(', ')}` : 'Nothing to apply.');

db.close();
