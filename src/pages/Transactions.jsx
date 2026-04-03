import { transactions } from "../data/transactions";
import { useState } from "react";

export default function Transactions({ role }) {
  const [search, setSearch] = useState("");

  const filteredTransactions = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 style={{ color: "#00C49F" }}>
  Transactions
</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Admin button */}
      {role === "admin" && (
        <div style={{ marginTop: "10px" }}>
          <button>Add Transaction</button>
        </div>
      )}

      {/* Table */}
      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filteredTransactions.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}