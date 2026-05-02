function Filters({
  filterCategory,
  setFilterCategory,
  sort,
  setSort,
  fromDate,
  toDate,
  setFromDate,
  setToDate,
}) {
  const clearFilters = () => {
    setFilterCategory("all");
    setSort("latest");
    setFromDate("");
    setToDate("");
  };

  return (
    <div className="filters">
    
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
      >
        <option value="all">All</option>
        <option value="food">Food</option>
        <option value="travel">Travel</option>
        <option value="shopping">Shopping</option>
        <option value="bills">Bills</option>
        <option value="entertainment">Entertainment</option>
      </select>

         <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="latest">Latest</option>
        <option value="amount">Amount</option>
      </select>

      <input
        type="date"
        value={fromDate}
        onChange={(e) => setFromDate(e.target.value)}
      />

      <input
        type="date"
        value={toDate}
        onChange={(e) => setToDate(e.target.value)}
      />

      <button className="clear-btn" onClick={clearFilters}>
        Clear
      </button>
    </div>
  );
}

export default Filters;