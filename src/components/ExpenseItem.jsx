function ExpenseItem({ expense, onDelete }) {
    return (
        <div className="item">
            <h4>{expense.title}</h4>
            <p><strong>{expense.amount}</strong></p>
            <p className="category">{expense.category}</p>
            <p>{expense.date}</p>

            <button onClick={() => onDelete(expense.id)}>Delete</button>
        </div>
    );
}

export default ExpenseItem;