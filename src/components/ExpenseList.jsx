function ExpenseList({ expenses, onDelete }) {
  
  const getCategoryColor = (category) => {
    switch (category) {
      case "Food":
        return "orange";
      case "Travel":
        return "blue";
      case "Shopping":
        return "purple";
      case "Bills":
        return "red";
      case "Entertainment":
        return "teal";
      default:
        return "#4caf50";
    }
  };

  return (
    <div className="expense-list">
      {expenses.length === 0 ? (
        <p className="empty">No expenses found</p>
      ) : (
        expenses.map((e) => (
          <div
            key={e.id}
            className="expense-card"
            style={{
              borderLeft: `5px solid ${getCategoryColor(e.category)}`,
            }}
          >
            {/* LEFT SIDE */}
            <div className="expense-left">
              <h4>{e.title}</h4>
              <p>
                {e.category} • {e.date}
              </p>
            </div>

            {/* RIGHT SIDE */}
            <div className="expense-right">
              <span className="amount">₹{e.amount}</span>

              <button
                className="delete-btn"
                onClick={() => onDelete(e.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ExpenseList;