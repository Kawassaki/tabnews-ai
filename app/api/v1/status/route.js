import { query } from "../../../../infra/database";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const versionResult = await query("SHOW server_version;");
  const maxConnectionsResult = await query("SHOW max_connections;");
  const openedConnectionsResult = await query({
    text: "SELECT count(*)::int AS opened_connections FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: "18.0", // quebra proposital: versão errada
        max_connections: Number(maxConnectionsResult.rows[0].max_connections),
        opened_connections: openedConnectionsResult.rows[0].opened_connections,
      },
    },
  });
}
