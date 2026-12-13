import { useState } from "react";
import { Plus, Search, Trash2, Users, X } from "lucide-react";

const initialClients = [
  { id: 1, name: "Acme Corporation", email: "hello@acme.com", service: "Website Development", status: "Active" },
  { id: 2, name: "Bright Solutions", email: "contact@bright.com", service: "UI/UX Design", status: "Active" },
  { id: 3, name: "Nova Technologies", email: "info@nova.com", service: "Monthly Retainer", status: "Active" },
  { id: 4, name: "Urban Creative", email: "team@urban.com", service: "Brand Identity", status: "Inactive" }
];

export default function Clients() {
  const [clients, setClients] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nexora-clients")) || initialClients;
    } catch {
      return initialClients;
    }
  });
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", service: "" });

  function save(next) {
    setClients(next);
    localStorage.setItem("nexora-clients", JSON.stringify(next));
  }

  function addClient(e) {
    e.preventDefault();
    save([...clients, { ...form, id: Date.now(), status: "Active" }]);
    setForm({ name: "", email: "", service: "" });
    setShowForm(false);
  }

  const filtered = clients.filter(client =>
    `${client.name} ${client.email} ${client.service}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="clients-page">
      <div className="clients-toolbar">
        <div className="clients-count">
          <span className="clients-count-icon"><Users size={20}/></span>
          <div><strong>{clients.length} Clients</strong><small>Manage your business relationships</small></div>
        </div>
        <button className="primary-button" onClick={() => setShowForm(true)}><Plus size={17}/> Add client</button>
      </div>

      <label className="clients-search">
        <Search size={17}/>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients..."/>
      </label>

      <div className="panel clients-table-panel">
        <div className="table-wrap">
          <table>
            <thead><tr><th>CLIENT</th><th>EMAIL</th><th>SERVICE</th><th>STATUS</th><th>ACTION</th></tr></thead>
            <tbody>
              {filtered.map(client => (
                <tr key={client.id}>
                  <td><button className="client-name-button" onClick={() => setSelected(client)}>{client.name}</button></td>
                  <td>{client.email}</td>
                  <td>{client.service}</td>
                  <td><span className={`status ${client.status === "Active" ? "paid" : "pending"}`}>{client.status}</span></td>
                  <td><button className="delete-client" aria-label={`Delete ${client.name}`} onClick={() => save(clients.filter(c => c.id !== client.id))}><Trash2 size={16}/></button></td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan="5">No matching clients found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <form className="client-modal" onSubmit={addClient} onClick={e => e.stopPropagation()}>
            <div className="modal-heading"><h2>Add new client</h2><button type="button" onClick={() => setShowForm(false)}><X/></button></div>
            <label>Client name<input required value={form.name} onChange={e => setForm({...form,name:e.target.value})}/></label>
            <label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form,email:e.target.value})}/></label>
            <label>Service<input required value={form.service} onChange={e => setForm({...form,service:e.target.value})}/></label>
            <button className="primary-button" type="submit"><Plus size={16}/> Save client</button>
          </form>
        </div>
      )}

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="client-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-heading"><h2>Client details</h2><button onClick={() => setSelected(null)}><X/></button></div>
            <h3>{selected.name}</h3>
            <p>{selected.email}</p><p>{selected.service}</p>
            <span className={`status ${selected.status === "Active" ? "paid" : "pending"}`}>{selected.status}</span>
          </div>
        </div>
      )}
    </section>
  );
}
