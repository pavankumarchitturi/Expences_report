import { CATEGORIES } from "../constants";

function Filters({ filterCategory, setFilterCategory, dateRange, setDateRange }) {
    return (
        <div className="filters">
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                <option value="all">All</option>
                {CATEGORIES.map(c =>(
                    <option key={c.id} value={c.id}>{c.label}</option>
                ))}
            </select>

            <input
                type="date"
                value={dateRange.from}
                onChange={(e) => setDateRange({...dateRange, from: e.target.value })}
            />

            <input
                type="date"
                value={dateRange.to}
                onChange={(e) => setDateRange({...dateRange, to: e.target.value })}
            />
        </div>
    );
}

export default Filters;