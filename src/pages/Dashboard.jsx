import { transactions } from "../data/transactions";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

export default function Dashboard() {
  //  Calculate values
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expenses;

  //  Pie Chart data
  const data = [
    { name: "Income", value: income },
    { name: "Expenses", value: expenses },
  ];

  //  Highest expense (clean)
  const highestExpense = transactions
    .filter((t) => t.type === "expense")
    .sort((a, b) => b.amount - a.amount)[0]?.category;

  //  Trend (running balance — better than raw amount)
  let runningBalance = 0;
  const trendData = transactions.map((t) => {
    runningBalance += t.type === "income" ? t.amount : -t.amount;
    return {
      date: t.date,
      balance: runningBalance,
    };
  });

  return (
    <div>
      <h2 style={{ color: "#00C49F" }}>
  Dashboard Overview
</h2>

      {/*  Cards */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={{ border: "1px solid", padding: "10px" }}>
          💰 Balance: {balance}
        </div>

        <div style={{ border: "1px solid", padding: "10px" }}>
          📈 Income: {income}
        </div>

        <div style={{ border: "1px solid", padding: "10px" }}>
          📉 Expenses: {expenses}
        </div>
      </div>

      {/*  Pie Chart */}
      <div style={{ marginTop: "40px" }}>
        <h3>Spending Breakdown</h3>

        <PieChart width={400} height={300}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            <Cell fill="#00C49F" />
            <Cell fill="#FF8042" />
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </div>

      {/*  Line Chart (Time-based visualization) */}
      <div style={{ marginTop: "40px" }}>
        <h3>Balance Trend</h3>

        <LineChart width={500} height={300} data={trendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Line type="monotone" dataKey="balance" stroke="#8884d8" />
        </LineChart>
      </div>

      {/*  Insights */}
      <div style={{ marginTop: "40px" }}>
        <h3>Insights</h3>

        <p>Total Transactions: {transactions.length}</p>

        <p>Highest Expense: {highestExpense}</p>

        <p>💡 You are spending more on {highestExpense}</p>
      </div>
    </div>
  );
}