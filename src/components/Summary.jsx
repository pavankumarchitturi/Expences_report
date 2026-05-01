function Summary({ expenses }) {
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    return (
        <div className="summary">
            Total: {total}
        </div>
    );
}

export default Summary;