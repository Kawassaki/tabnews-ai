import { query } from "../../../../infra/database";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const versionResult = await query("SHOW server_version;");
  const maxConnectionsResult = await query("SHOW max_connections;");
  // current_database() funciona tanto com a DATABASE_URL quanto com as
  // credenciais separadas
  const openedConnectionsResult = await query(
    "SELECT count(*)::int AS opened_connections FROM pg_stat_activity WHERE datname = current_database();",
  );

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: versionResult.rows[0].server_version,
        max_connections: Number(maxConnectionsResult.rows[0].max_connections),
        opened_connections: openedConnectionsResult.rows[0].opened_connections,
      },
    },
  });
}
