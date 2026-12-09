import { useEffect, useState } from "react";
import { PluginApiMethod, type PluginContext } from "@tessellatepos/plugin-sdk";
import type { TabArrResponse } from "@/db/mountDB";

interface TabRow {
  id: number;
  name: string;
  tab_amount: number;
}

function Management({ context }: { context: PluginContext }) {
  const [rows, setRows] = useState<TabRow[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // fetch tabs if user can manage
  const fetchTabs = async () => {
    setLoading(true);
    try {
      const tabs = await context.api.call<TabArrResponse>(
        "/api/tab",
        PluginApiMethod.GET,
    );
      setRows(tabs.entries);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch tabs: ", err);
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(
    () => {
      fetchTabs();
    }, [context.api]
  );

  const filtered = rows
    .filter((row) => row.name.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => Number(b.tab_amount) - Number(a.tab_amount)); // sort by highest

  const totalOwed = filtered.reduce((sum, row) => sum + Number(row.tab_amount), 0);
  // render management interface as a table
  return (
    <div>
      <button onClick={() => (window.location.href = "/")}>Back</button>
      <h1>Tab Management</h1>
      <p>Total outstanding: ${(totalOwed / 100).toFixed(2)} CAD</p>

      <input
        type="text"
        placeholder="Search name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id}>
                <td>{row.name}</td>
                <td>${(Number(row.tab_amount) / 100).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Management;
