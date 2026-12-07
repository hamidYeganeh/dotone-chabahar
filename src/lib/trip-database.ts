import "server-only";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
// @types/node in this project targets Node 20. The runtime provides SQLite on Node 22.13+.
// @ts-expect-error node:sqlite is provided by the project's Node runtime.
import { DatabaseSync } from "node:sqlite";

let database: DatabaseSync | undefined;
export function tripDatabase() {
  if (database) return database;
  const filename = resolve(
    /*turbopackIgnore: true*/ process.env.TRIP_DB_PATH || ".data/trips.sqlite",
  );
  mkdirSync(dirname(filename), { recursive: true });
  const connection = new DatabaseSync(filename);
  connection.exec(`PRAGMA journal_mode=WAL;
 PRAGMA busy_timeout=5000;
 CREATE TABLE IF NOT EXISTS trips (
 id TEXT PRIMARY KEY, hotel TEXT NOT NULL, destination TEXT NOT NULL, createdAt INTEGER NOT NULL,
 arrivalAt INTEGER NOT NULL, autoAssignAt INTEGER, driver TEXT, cancelled INTEGER NOT NULL DEFAULT 0
 );
 CREATE TABLE IF NOT EXISTS finished_trips(id TEXT PRIMARY KEY, finishedAt INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS trip_reviews (tripId TEXT PRIMARY KEY, feedback TEXT NOT NULL, createdAt INTEGER NOT NULL);`);
  connection.exec("BEGIN IMMEDIATE");
  try {
    const columns = connection.prepare("PRAGMA table_info(trips)").all() as {
      name: string;
    }[];
    if (!columns.some((column) => column.name === "service"))
      connection.exec(
        "ALTER TABLE trips ADD COLUMN service TEXT NOT NULL DEFAULT 'economy'",
      );
    connection.exec("COMMIT");
  } catch (error) {
    connection.exec("ROLLBACK");
    connection.close();
    throw error;
  }
  database = connection;
  return connection;
}
