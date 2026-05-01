import { useState } from "react";
import { CATEGORIES } from "../constants";

function ExpenseForm({ onAdd }) {
    const [form, setForm] = useState({
        title : "",
        amount : "",
        category : "food",
        date : ""
    });

    const today = new Date().toISOString().split("T") [0];

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!form.title || !form.amount || !form.date) return;

        onAdd(form);
        setForm({ title: "", amount: "", category: "food", date: ""});
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                placeholder="Title"
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
            />

            <input
                 type="number"
                 placeholder="Amount"
                 value={form.amount}
                 onChange={(e) => setForm({...form, amount: e.target.value})}
            />

            <select
                value={form.category}
                onChange={(e) => setForm({...form, category: e.target.value})}
                >
                    {CATEGORIES.map(c => (
                        <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                </select>

                <input 
                    type="date"
                    value={form.date}
                    max={today}
                    onChange={(e) => setForm({...form, date: e.target.value})}
                />

                <button>Add</button>
        </form>
    );
}

export default ExpenseForm;