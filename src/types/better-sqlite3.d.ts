declare module 'better-sqlite3' {
    export interface RunResult {
        changes: number;
        lastInsertRowid: number | bigint;
    }

    export interface Statement {
        run(...params: any[]): RunResult;
        get(...params: any[]): any;
        all(...params: any[]): any[];
        iterate(...params: any[]): Iterable<any>;
        bind(...params: any[]): Statement;
        pluck(value?: boolean): Statement;
    }

    export default class Database {
        constructor(filename?: string, options?: any);
        prepare(sql: string): Statement;
        exec(sql: string): void;
        close(): void;
    }
}
