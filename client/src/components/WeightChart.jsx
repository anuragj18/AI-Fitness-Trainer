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
                <div className="w-14 h-14 rounded-2xl authkit-icon-tile flex items-center justify-center mb-4">
                    <LineChartIcon size={24} className="text-[#C8DAF6]" />
                </div>

                <p className="text-[#98A3B8]">
                    Add a progress entry to see your weight trend here.
                </p>
            </div>
        );
    }

    return (
        <ResponsiveContainer width="100%" height={350}>
            <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(168, 192, 232, 0.1)" />

                <XAxis
                    dataKey="date"
                    tick={{ fill: "#98A3B8", fontSize: 12 }}
                    stroke="rgba(168, 192, 232, 0.2)"
                />

                <YAxis
                    tick={{ fill: "#98A3B8", fontSize: 12 }}
                    stroke="rgba(168, 192, 232, 0.2)"
                />

                <Tooltip
                    contentStyle={{
                        backgroundColor: "#0D111C",
                        border: "1px solid rgba(168, 192, 232, 0.22)",
                        borderRadius: "12px",
                        fontSize: "13px",
                        color: "#EEF2F8"
                    }}
                    labelStyle={{ color: "#EEF2F8", fontWeight: 600 }}
                />

                <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="#8AB4F8"
                    strokeWidth={3}
                    dot={{ fill: "#C8DAF6", r: 4 }}
                    activeDot={{ fill: "#FFFFFF", stroke: "#8AB4F8", strokeWidth: 2, r: 6 }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
};

export default WeightChart;
