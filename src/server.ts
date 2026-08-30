import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import { createDatabase } from './db/connection';
import { runMigrations } from './db/migrator';
import { createRoutes } from './routes';
import { errorHandler } from './middlewares/errorHandler';

const PORT = Number(process.env.PORT ?? 3000);

const db = createDatabase();

if (process.env.MIGRATE_ON_START === '1') {
    const ran = runMigrations(db);
    console.log(ran.length ? `Applied ${ran.length} migration(s): ${ran.join(', ')}` : 'Migrations up to date.');
}

const app = express();

app.use(cors());
app.use(express.json());

app.use(createRoutes(db));

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
