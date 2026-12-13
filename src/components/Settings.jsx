import { useState } from "react";
import { Save, Building2, RotateCcw, Settings as SettingsIcon } from "lucide-react";

const defaultSettings = {
  businessName: "NEXORA STUDIOS",
  email: "randhawahamza19@gmail.com",
  phone: "+923088310371",
  currency: "USD",
  address: ""
};

export default function Settings() {
  const [settings, setSettings] = useState(() => {
    try {
      return {
        ...defaultSettings,
        ...JSON.parse(localStorage.getItem("nexora-business-settings") || "{}")
      };
    } catch {
      return defaultSettings;
    }
  });

  const [message, setMessage] = useState("");

  function update(field, value) {
    setSettings(previous => ({ ...previous, [field]: value }));
    setMessage("");
  }

  function saveSettings(e) {
    e.preventDefault();
    localStorage.setItem("nexora-business-settings", JSON.stringify(settings));
    setMessage("Business settings saved successfully.");
  }

  function resetDemo() {
    const confirmed = window.confirm(
      "Reset demo data? This will remove saved clients, invoices and transactions."
    );

    if (!confirmed) return;

    ["nexora-clients", "nexora-invoices", "nexora-transactions"]
      .forEach(key => localStorage.removeItem(key));

    setMessage("Demo data reset. Refresh the page to reload sample data.");
  }

  return (
    <section className="settings-page">
      <div className="invoice-toolbar">
        <div>
          <h2>Business Settings</h2>
          <p>Manage your business profile and preferences.</p>
        </div>
        <SettingsIcon size={23}/>
      </div>

      <form className="panel settings-panel" onSubmit={saveSettings}>
        <div className="settings-heading">
          <span className="analytics-icon"><Building2 size={20}/></span>
          <div>
            <h3>Business profile</h3>
            <p>Your business information and contact details.</p>
          </div>
        </div>

        <div className="settings-fields">
          <label>
            Business name
            <input required value={settings.businessName}
              onChange={e => update("businessName", e.target.value)}/>
          </label>

          <label>
            Business email
            <input required type="email" value={settings.email}
              onChange={e => update("email", e.target.value)}/>
          </label>

          <label>
            Phone number
            <input value={settings.phone}
              onChange={e => update("phone", e.target.value)}/>
          </label>

          <label>
            Business address
            <input value={settings.address}
              onChange={e => update("address", e.target.value)}
              placeholder="Enter business address"/>
          </label>

          <label>
            Preferred currency
            <select value={settings.currency}
              onChange={e => update("currency", e.target.value)}>
              <option value="USD">USD — US Dollar</option>
              <option value="PKR">PKR — Pakistani Rupee</option>
              <option value="GBP">GBP — British Pound</option>
              <option value="EUR">EUR — Euro</option>
              <option value="AED">AED — UAE Dirham</option>
            </select>
          </label>
        </div>

        <div className="settings-actions">
          <button className="primary-button" type="submit">
            <Save size={16}/> Save settings
          </button>
        </div>

        {message && <p className="settings-message">{message}</p>}
      </form>

      <div className="panel settings-panel reset-panel">
        <div>
          <h3>Reset demo data</h3>
          <p>Remove locally saved clients, invoices and transactions.</p>
        </div>
        <button className="reset-button" type="button" onClick={resetDemo}>
          <RotateCcw size={16}/> Reset data
        </button>
      </div>
    </section>
  );
}
