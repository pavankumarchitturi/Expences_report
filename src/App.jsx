import { useEffect, useState } from "react";
import { loadExpenses, saveExpenses } from "./utils/storage";
import { ITEMS_PER_PAGE } from "./constants";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Filters from "./components/Filters";
import Summary from "./components/Summary";
import Chart from "./components/Chart";
import Pagination from "./components/Pagination";
import Message from "./components/Message";
import MonthlySummary from "./components/MonthlySummary";
import Loader from "./components/Loader";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filterCategory, setFilterCategory] = useState("all");
  const [sort, setSort] = useState("latest");

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setTimeout(() => {
      const data = loadExpenses();
      setExpenses(data);
      setLoading(false);
    }, 500);
  }, []);

    useEffect(() => {
    if (!loading) {
      saveExpenses(expenses);
    }
  }, [expenses, loading]);

    const addExpense = (data) => {
    if (!data.title || data.amount <= 0 || !data.date) {
      setMessage("❌ Invalid input");
      return;
    }

    const newExpense = {
      ...data,
      id: Date.now(),
      amount: Number(data.amount),
    };

    setExpenses([newExpense, ...expenses]);
    setMessage("✅ Expense added");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
    setMessage("🗑️ Expense deleted");
  };

   const filtered = expenses
    .filter((e) => {
      const matchCategory =
        filterCategory === "all" || e.category === filterCategory;

      const expenseDate = new Date(e.date);

      const matchFrom = fromDate
        ? expenseDate >= new Date(fromDate)
        : true;

      const matchTo = toDate
        ? expenseDate <= new Date(toDate)
        : true;

      return matchCategory && matchFrom && matchTo;
    })
    .sort((a, b) => {
      if (sort === "amount") return b.amount - a.amount;
      return new Date(b.date) - new Date(a.date);
    });

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginated = filtered.slice(start, start + ITEMS_PER_PAGE);

  if (loading) return <Loader />;

  return (
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      {message && <Message text={message} />}

      <ExpenseForm onAdd={addExpense} />

     <Filters
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        sort={sort}
        setSort={setSort}
        fromDate={fromDate}
        toDate={toDate}
        setFromDate={setFromDate}
        setToDate={setToDate}
      />

      <Summary expenses={filtered} />
      <MonthlySummary expenses={filtered} />

      <div className="dashboard">
        <div className="left">
          <Chart expenses={filtered} />
        </div>

        <div className="right">
          {filtered.length === 0 ? (
            <p className="empty">No expenses found</p>
          ) : (
            <>
              <ExpenseList
                expenses={paginated}
                onDelete={deleteExpense}
              />

              <Pagination
                total={filtered.length}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;