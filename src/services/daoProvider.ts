import { getDaosFromService } from './sqliteService';

const ds: any = require('./dataService');
const db: any = ds.db;

function tryGetDaos() {
    try {
        return getDaosFromService(db as any);
    } catch (e) {
        return null;
    }
}

export function getDaos() {
    return tryGetDaos();
}

export default getDaos;
