
import { Client } from "pg";

const pgClient = new Client("postgresql://neondb_owner:YOUR_PASSWORD@ep-snowy-hall-ai5jkabl-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require");

async function main() {
  await pgClient.connect();

  console.log("Connected to PostgreSQL");

  const result = await pgClient.query("SELECT NOW()");

  console.log(result.rows);

  await pgClient.end();
}

main().catch((err) => {
  console.error("Database Error:", err);
});

