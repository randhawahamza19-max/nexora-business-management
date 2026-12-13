import { useMemo } from "react";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  ChartNoAxesCombined,
  PieChart
} from "lucide-react";

const sampleTransactions = [
  { id: 1, title: "Website Development", category: "Services", type: "Income", amount: 1200, date: "2026-12-02" },
  { id: 2, title: "Software Subscription", category: "Software", type: "Expense", amount: 45, date: "2026-12-04" },
  { id: 3, title: "UI/UX Project", category: "Services", type: "Income", amount: 650, date: "2026-12-07" },
  { id: 4, title: "Marketing Campaign", category: "Marketing", type: "Expense", amount: 120, date: "2026-12-09" }
];

function readTransactions() {
  try {
    return JSON.parse(localStorage.getItem("nexora-transactions")) || sampleTransactions;
  } catch {
    return sampleTransactions;
  }
}

const money = value => `$${value.toLocaleString(undefined, {
  maximumFractionDigits: 2
})}`;

export default function Analytics() {
  const transactions = readTransactions();

  const income = transactions
    .filter(item => item.type === "Income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expenses = transactions
    .filter(item => item.type === "Expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const profit = income - expenses;
  const margin = income > 0 ? (profit / income) * 100 : 0;

  const monthlyData = useMemo(() => {
    const months = [];
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

      months.push({
        key,
        label: date.toLocaleString("en", { month: "short" }),
        income: 0,
        expenses: 0
      });
    }

    transactions.forEach(item => {
      const month = months.find(m => m.key === item.date?.slice(0, 7));
      if (!month) return;

      if (item.type === "Income") month.income += Number(item.amount);
      if (item.type === "Expense") month.expenses += Number(item.amount);
    });

    return months;
  }, [transactions]);

  const maxValue = Math.max(
    1,
    ...monthlyData.flatMap(m => [m.income, m.expenses])
  );

  const categories = transactions
    .filter(item => item.type === "Expense")
    .reduce((result, item) => {
      result[item.category] = (result[item.category] || 0) + Number(item.amount);
      return result;
    }, {});

  const categoryList = Object.entries(categories)
    .sort((a, b) => b[1] - a[1]);

  return (
    <section className="analytics-page">
      <div className="invoice-toolbar">
        <div>
          <h2>Business Analytics</h2>
          <p>Understand your business performance at a glance.</p>
        </div>
        <span className="analytics-live">
          <span/> Based on saved transactions
        </span>
      </div>

      <div className="analytics-stats">
        <div className="panel analytics-stat">
          <span className="analytics-icon"><TrendingUp size={19}/></span>
          <small>Total income</small>
          <strong>{money(income)}</strong>
        </div>

        <div className="panel analytics-stat">
          <span className="analytics-icon expense-icon"><TrendingDown size={19}/></span>
          <small>Total expenses</small>
          <strong>{money(expenses)}</strong>
        </div>

        <div className="panel analytics-stat">
          <span className="analytics-icon"><Wallet size={19}/></span>
          <small>Net profit</small>
          <strong className={profit >= 0 ? "income-text" : "expense-text"}>
            {money(profit)}
          </strong>
        </div>

        <div className="panel analytics-stat">
          <span className="analytics-icon"><ChartNoAxesCombined size={19}/></span>
          <small>Profit margin</small>
          <strong>{margin.toFixed(1)}%</strong>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="panel analytics-panel">
          <div className="analytics-panel-heading">
            <div>
              <h3>Monthly performance</h3>
              <p>Income and expenses · Last 6 months</p>
            </div>
            <ChartNoAxesCombined size={20}/>
          </div>

          <div className="chart-legend">
            <span><i className="legend-income"/> Income</span>
            <span><i className="legend-expense"/> Expenses</span>
          </div>

          <div className="monthly-chart">
            {monthlyData.map(month => (
              <div className="month-column" key={month.key}>
                <div className="month-bars">
                  <div
                    className="month-bar income-bar"
                    style={{ height: `${Math.max(3, month.income / maxValue * 100)}%` }}
                    title={`Income: ${money(month.income)}`}
                  />
                  <div
                    className="month-bar expense-bar"
                    style={{ height: `${Math.max(3, month.expenses / maxValue * 100)}%` }}
                    title={`Expenses: ${money(month.expenses)}`}
                  />
                </div>
                <small>{month.label}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="panel analytics-panel">
          <div className="analytics-panel-heading">
            <div>
              <h3>Expense breakdown</h3>
              <p>Spending by category</p>
            </div>
            <PieChart size={20}/>
          </div>

          {categoryList.length ? (
            <div className="category-list">
              {categoryList.map(([category, amount]) => (
                <div className="category-item" key={category}>
                  <div className="category-info">
                    <span>{category}</span>
                    <strong>{money(amount)}</strong>
                  </div>
                  <div className="category-track">
                    <span style={{
                      width: `${expenses ? amount / expenses * 100 : 0}%`
                    }}/>
                  </div>
                  <small>{expenses ? (amount / expenses * 100).toFixed(1) : 0}% of expenses</small>
                </div>
              ))}
            </div>
          ) : (
            <p className="analytics-empty">No expense data available yet.</p>
          )}
        </div>
      </div>

      <div className="panel analytics-summary">
        <div>
          <h3>Business performance summary</h3>
          <p>
            {income === 0 && expenses === 0
              ? "Add transactions to start analyzing your business."
              : profit >= 0
                ? `Your business has a positive net balance of ${money(profit)}.`
                : `Your expenses exceed income by ${money(Math.abs(profit))}.`
            }
          </p>
        </div>
        <div className="summary-balance">
          <small>Net balance</small>
          <strong>{money(profit)}</strong>
        </div>
      </div>
    </section>
  );
}
