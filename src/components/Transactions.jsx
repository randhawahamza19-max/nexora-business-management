import { useState } from "react";
import { Plus, Search, Trash2, X, Wallet } from "lucide-react";

const initialTransactions = [
  { id: 1, title: "Website Development", category: "Services", type: "Income", amount: 1200, date: "2026-12-02" },
  { id: 2, title: "Software Subscription", category: "Software", type: "Expense", amount: 45, date: "2026-12-04" },
  { id: 3, title: "UI/UX Project", category: "Services", type: "Income", amount: 650, date: "2026-12-07" },
  { id: 4, title: "Marketing Campaign", category: "Marketing", type: "Expense", amount: 120, date: "2026-12-09" }
];

export default function Transactions() {
  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nexora-transactions")) || initialTransactions;
    } catch {
      return initialTransactions;
    }
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "Services",
    type: "Income",
    amount: "",
    date: new Date().toISOString().slice(0, 10)
  });

  function save(next) {
    setTransactions(next);
    localStorage.setItem("nexora-transactions", JSON.stringify(next));
  }

  function addTransaction(e) {
    e.preventDefault();

    const transaction = {
      ...form,
      id: Date.now(),
      amount: Number(form.amount)
    };

    save([transaction, ...transactions]);
    setForm({
      title: "",
      category: "Services",
      type: "Income",
      amount: "",
      date: new Date().toISOString().slice(0, 10)
    });
    setShowForm(false);
  }

  const filtered = transactions.filter(item =>
    `${item.title} ${item.category} ${item.type}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const income = transactions
    .filter(item => item.type === "Income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenses = transactions
    .filter(item => item.type === "Expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = income - expenses;

  return (
    <section className="transactions-page">
      <div className="invoice-toolbar">
        <div>
          <h2>Transactions</h2>
          <p>Track your business income and expenses.</p>
        </div>
        <button className="primary-button" onClick={() => setShowForm(true)}>
          <Plus size={17}/> Add transaction
        </button>
      </div>

      <div className="invoice-stats">
        <div className="panel invoice-stat">
          <small>Total income</small>
          <strong className="income-text">${income.toLocaleString()}</strong>
        </div>
        <div className="panel invoice-stat">
          <small>Total expenses</small>
          <strong className="expense-text">${expenses.toLocaleString()}</strong>
        </div>
        <div className="panel invoice-stat">
          <small>Net balance</small>
          <strong>${balance.toLocaleString()}</strong>
        </div>
      </div>

      <label className="clients-search">
        <Search size={17}/>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search transactions..."
        />
      </label>

      <div className="panel clients-table-panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>DESCRIPTION</th>
                <th>CATEGORY</th>
                <th>DATE</th>
                <th>TYPE</th>
                <th>AMOUNT</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id}>
                  <td><strong>{item.title}</strong></td>
                  <td>{item.category}</td>
                  <td>{item.date}</td>
                  <td>
                    <span className={`status ${item.type === "Income" ? "paid" : "pending"}`}>
                      {item.type}
                    </span>
                  </td>
                  <td className={item.type === "Income" ? "income-text" : "expense-text"}>
                    {item.type === "Income" ? "+" : "-"}${item.amount.toLocaleString()}
                  </td>
                  <td>
                    <button
                      className="delete-client"
                      aria-label={`Delete ${item.title}`}
                      onClick={() => save(transactions.filter(t => t.id !== item.id))}
                    >
                      <Trash2 size={16}/>
                    </button>
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr><td colSpan="6">No transactions found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <form className="client-modal" onSubmit={addTransaction} onClick={e => e.stopPropagation()}>
            <div className="modal-heading">
              <h2><Wallet size={19}/> Add transaction</h2>
              <button type="button" onClick={() => setShowForm(false)}><X/></button>
            </div>

            <label>Description
              <input required value={form.title}
                onChange={e => setForm({...form, title: e.target.value})}
                placeholder="Transaction description"/>
            </label>

            <label>Transaction type
              <select value={form.type}
                onChange={e => setForm({...form, type: e.target.value})}>
                <option>Income</option>
                <option>Expense</option>
              </select>
            </label>

            <label>Category
              <select value={form.category}
                onChange={e => setForm({...form, category: e.target.value})}>
                <option>Services</option>
                <option>Software</option>
                <option>Marketing</option>
                <option>Equipment</option>
                <option>Office</option>
                <option>Other</option>
              </select>
            </label>

            <label>Amount (USD)
              <input required type="number" min="0.01" step="0.01"
                value={form.amount}
                onChange={e => setForm({...form, amount: e.target.value})}
                placeholder="250"/>
            </label>

            <label>Date
              <input required type="date" value={form.date}
                onChange={e => setForm({...form, date: e.target.value})}/>
            </label>

            <button className="primary-button" type="submit">
              <Plus size={16}/> Save transaction
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
