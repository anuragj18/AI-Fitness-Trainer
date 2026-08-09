import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";
import { LineChart as LineChartIcon } from "lucide-react";

const WeightChart = ({ progress }) => {

    const chartData = progress.map((item) => ({

        date: new Date(item.createdAt).toLocaleDateString(),

        weight: item.weight

    }));

    if (chartData.length === 0) {

        return (

            <div className="flex flex-col items-center justify-center text-center py-16">

                <div

                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"

                    style={{ backgroundColor: "#EFF4EC" }}

                >

                    <LineChartIcon size={24} style={{ color: "#16423C" }} />

                </div>

                <p style={{ color: "#6B7A73" }}>

                    Add a progress entry to see your weight trend here.

                </p>

            </div>

        );

    }

    return (

        <ResponsiveContainer
            width="100%"
            height={350}
        >

            <LineChart
                data={chartData}
            >

                <CartesianGrid strokeDasharray="3 3" stroke="#E4E9E1" />

                <XAxis
                    dataKey="date"
                    tick={{ fill: "#6B7A73", fontSize: 12 }}
                    stroke="#DCE6D7"
                />

                <YAxis
                    tick={{ fill: "#6B7A73", fontSize: 12 }}
                    stroke="#DCE6D7"
                />

                <Tooltip
                    contentStyle={{
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #E4E9E1",
                        borderRadius: "12px",
                        fontSize: "13px"
                    }}
                    labelStyle={{ color: "#16423C", fontWeight: 600 }}
                />

                <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="#16423C"
                    strokeWidth={3}
                    dot={{ fill: "#16423C", r: 4 }}
                    activeDot={{ fill: "#B4E24B", stroke: "#16423C", strokeWidth: 2, r: 6 }}
                />

            </LineChart>

        </ResponsiveContainer>

    );

};

export default WeightChart;