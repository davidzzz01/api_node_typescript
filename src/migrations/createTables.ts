import Database from 'better-sqlite3';

const inMemory = process.env.SQLITE_IN_MEMORY === '1';
const filename = process.env.SQLITE_FILENAME ?? 'data.db';
const db: any = new (Database as any)(inMemory ? ':memory:' : filename);

console.log('Running migrations against', inMemory ? ':memory:' : filename);

db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    sku TEXT
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY,
    productIds TEXT,
    total REAL,
    createdAt TEXT,
    status TEXT
  );

  CREATE TABLE IF NOT EXISTS sales (
    id INTEGER PRIMARY KEY,
    orderId INTEGER,
    productId INTEGER,
    quantity INTEGER,
    total REAL,
    soldAt TEXT
  );
`);

console.log('Migrations applied.');
db.close();
