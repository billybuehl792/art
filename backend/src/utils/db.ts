import pool from "../db";
import { colorOutput, statusOutput } from "./cli";

export const checkDbConnection = async () => {
  const client = await pool.connect();

  try {
    const result = await client.query(`
      SELECT
        current_database() AS database,
        current_user AS user,
        current_schema() AS schema,
        inet_server_addr() AS host,
        inet_server_port() AS port
    `);

    const { database, user, host, port } = result.rows[0];
    const url = `postgres://${user}@${host}:${port}/${database}`;

    console.log(
      `${statusOutput("DB Connected:", "success")} ${colorOutput(url, "info")}`,
    );
  } finally {
    client.release();
  }
};
