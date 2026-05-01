import { useEffect, useState } from "react";
import { loadExpenses, saveExpenses } from "./utils/storage";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Filters from "./components/Filters";
import Summary from "./components/Summary";
import Chart from "./components/Chart";

function App() {
  const [expenses, setExpenses] = useState(loadExpenses());
  const [filterCategory, setFilterCategory] = useState("all");
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const addExpense = (data) => {
    if (!data.title || !data.amount) return;
    setExpenses([{ ...data, id: Date.now(), amount: Number(data.amount) }, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const filteredExpenses = expenses.filter((e) => {
    const matchCat = filterCategory === "all" || e.category === filterCategory;
    const matchFrom = !dateRange.from || e.date >= dateRange.from;
    const matchTo = !dateRange.to || e.date <= dateRange.to;
    return matchCat && matchFrom && matchTo;
  });

  const monthlySummary = expenses.reduce((acc, expense) => {
    if (!expense.date) return acc;

    const monthKey = new Date(expense.date).toLocaleString("default", {
      month: "long",
      year: "numeric",
    });

    acc[monthKey] = (acc[monthKey] || 0) + Number(expense.amount);
    return acc;
  }, {});

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <ExpenseForm onAdd={addExpense} />

      <Filters
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        dateRange={dateRange}
        setDateRange={setDateRange}
      />

       <div className="monthly-summary">
        <h2>Monthly Summary</h2>
        {Object.entries(monthlySummary).map(([month, total]) => (
          <div key={month}>
            {month}: {total}
          </div>
        ))}
      </div>

      <Summary expenses={filteredExpenses} />

     

      <Chart expenses={filteredExpenses} />

      <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
    </div>
  );
}

export default App;