import { useState } from "react";
import { CATEGORIES } from "../constants";



function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "food",
    date: ""
  });

  const today = new Date().toISOString().split("T")[0];
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if(!/^[A-Za-z\s]*$/.test(form.title)) {
            setError("only letters allowed in title");
            return;
          }

    onAdd(form);
    setForm({ title: "", amount: "", category: "food", date: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={form.title}
         onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      {error && <p className="error">{error}</p>}

      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        {CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.label}
          </option>
        ))}
      </select>

      <input
        type="date"
        max={today}
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <button>Add</button>
    </form>
  );
}

export default ExpenseForm;
