import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

function Chart({ expenses}) {
    const dataMap= {};

    expenses.forEach(e => {
        dataMap[e.category] = (dataMap[e.category] || 0) + e.amount;
    });

    const chartData = Object.entries(dataMap).map(([category, amount]) => ({
        category,
        amount
    }));
    return (
        <div className="chart">
            <h3>Category Breakdown</h3>

           <BarChart width={400} height={300} data={chartData}>
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" />
           </BarChart>
        </div>
    );
}

export default Chart;