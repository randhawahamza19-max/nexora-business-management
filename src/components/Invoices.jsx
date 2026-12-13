import { useState } from "react";
import { Plus, Search, Trash2, X, FileText } from "lucide-react";

const initialInvoices = [
  { id: 1, number: "INV-1001", client: "Acme Corporation", description: "Website Development", amount: 1200, date: "2026-12-01", status: "Paid" },
  { id: 2, number: "INV-1002", client: "Bright Solutions", description: "UI/UX Design", amount: 650, date: "2026-12-05", status: "Pending" },
  { id: 3, number: "INV-1003", client: "Nova Technologies", description: "Monthly Retainer", amount: 900, date: "2026-12-08", status: "Overdue" }
];

export default function Invoices() {
  const [invoices, setInvoices] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nexora-invoices")) || initialInvoices;
    } catch {
      return initialInvoices;
    }
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    client: "",
    description: "",
    amount: "",
    date: new Date().toISOString().slice(0, 10),
    status: "Pending"
  });

  function save(next) {
    setInvoices(next);
    localStorage.setItem("nexora-invoices", JSON.stringify(next));
  }

  function addInvoice(e) {
    e.preventDefault();

    const invoice = {
      ...form,
      id: Date.now(),
      number: `INV-${1000 + invoices.length + 1}`,
      amount: Number(form.amount)
    };

    save([invoice, ...invoices]);
    setForm({
      client: "",
      description: "",
      amount: "",
      date: new Date().toISOString().slice(0, 10),
      status: "Pending"
    });
    setShowForm(false);
  }

  const filtered = invoices.filter(invoice =>
    `${invoice.number} ${invoice.client} ${invoice.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const total = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);
  const paid = invoices.filter(invoice => invoice.status === "Paid")
    .reduce((sum, invoice) => sum + invoice.amount, 0);
  const pending = invoices.filter(invoice => invoice.status !== "Paid")
    .reduce((sum, invoice) => sum + invoice.amount, 0);

  return (
    <section className="invoices-page">
      <div className="invoice-toolbar">
        <div>
          <h2>Invoice Management</h2>
          <p>Create and manage your business invoices.</p>
        </div>
        <button className="primary-button" onClick={() => setShowForm(true)}>
          <Plus size={17}/> Create invoice
        </button>
      </div>

      <div className="invoice-stats">
        <div className="panel invoice-stat">
          <small>Total invoiced</small>
          <strong>${total.toLocaleString()}</strong>
        </div>
        <div className="panel invoice-stat">
          <small>Paid amount</small>
          <strong>${paid.toLocaleString()}</strong>
        </div>
        <div className="panel invoice-stat">
          <small>Outstanding</small>
          <strong>${pending.toLocaleString()}</strong>
        </div>
      </div>

      <label className="clients-search">
        <Search size={17}/>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search invoices..."
        />
      </label>

      <div className="panel clients-table-panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>INVOICE</th>
                <th>CLIENT</th>
                <th>DATE</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(invoice => (
                <tr key={invoice.id}>
                  <td>
                    <strong>{invoice.number}</strong>
                    <small className="invoice-description">{invoice.description}</small>
                  </td>
                  <td>{invoice.client}</td>
                  <td>{invoice.date}</td>
                  <td>${invoice.amount.toLocaleString()}</td>
                  <td>
                    <span className={`status ${
                      invoice.status === "Paid" ? "paid" : "pending"
                    }`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="delete-client"
                      aria-label={`Delete ${invoice.number}`}
                      onClick={() => save(invoices.filter(item => item.id !== invoice.id))}
                    >
                      <Trash2 size={16}/>
                    </button>
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr><td colSpan="6">No invoices found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <form className="client-modal" onSubmit={addInvoice} onClick={e => e.stopPropagation()}>
            <div className="modal-heading">
              <h2><FileText size={19}/> Create invoice</h2>
              <button type="button" onClick={() => setShowForm(false)}><X/></button>
            </div>

            <label>Client name
              <input required value={form.client}
                onChange={e => setForm({...form, client: e.target.value})}
                placeholder="Enter client name"/>
            </label>

            <label>Description
              <input required value={form.description}
                onChange={e => setForm({...form, description: e.target.value})}
                placeholder="Website development"/>
            </label>

            <label>Amount (USD)
              <input required type="number" min="0.01" step="0.01"
                value={form.amount}
                onChange={e => setForm({...form, amount: e.target.value})}
                placeholder="500"/>
            </label>

            <label>Issue date
              <input required type="date" value={form.date}
                onChange={e => setForm({...form, date: e.target.value})}/>
            </label>

            <label>Payment status
              <select value={form.status}
                onChange={e => setForm({...form, status: e.target.value})}>
                <option>Pending</option>
                <option>Paid</option>
                <option>Overdue</option>
              </select>
            </label>

            <button className="primary-button" type="submit">
              <Plus size={16}/> Save invoice
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
