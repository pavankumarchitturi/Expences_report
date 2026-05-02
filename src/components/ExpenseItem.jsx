function ExpenseItem({ expense, onDelete }) {
  return (
    <div className="item">
      <h4>{expense.title}</h4>
      <p>₹{expense.amount}</p>
      <p>{expense.category}</p>
      <p>{expense.date}</p>

      <button onClick={() => onDelete(expense.id)}>Delete</button>
    </div>
  );
}

export default ExpenseItem;