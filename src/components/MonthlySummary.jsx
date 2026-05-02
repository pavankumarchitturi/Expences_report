function MonthlySummary({ expenses }) {
  const summary = {};

   expenses.forEach((e) => {
    const month = new Date(e.date).toLocaleString("default", {
      month: "short",
      year: "numeric",
    });

    if (!summary[month]) {
      summary[month] = 0;
    }

    summary[month] += Number(e.amount);
  });

  return (
    <div className="monthly-summary">
      <h3>Monthly Summary</h3>

      {Object.keys(summary).length === 0 ? (
        <p>No data available</p>
      ) : (
        Object.entries(summary).map(([month, total]) => (
          <div key={month} className="summary-row">
            <span>{month}</span>
            <span>₹{total}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default MonthlySummary;