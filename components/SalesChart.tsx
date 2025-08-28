"use client";
import { useState } from "react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { salesData } from "../data/salesData";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658"];

export default function SalesChart() {
  const [chartType, setChartType] = useState("bar");
  const [threshold, setThreshold] = useState(0);

  const filteredData = salesData.filter(item => item.sales >= threshold);

  const renderChart = () => {
    switch (chartType) {
      case "line":
        return (
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="sales" stroke="#8884d8" />
          </LineChart>
        );
      case "pie":
        return (
          <PieChart>
            <Pie data={filteredData} dataKey="sales" nameKey="year" outerRadius={120}>
              {filteredData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        );
      default:
        return (
          <BarChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="sales" fill="#82ca9d" />
          </BarChart>
        );
    }
  };

  return (
    <div className="p-4 bg-white rounded-2xl shadow-md w-full">
      <div className="flex gap-2 mb-4">
        <button className="px-3 py-1 bg-blue-500 text-white rounded" onClick={() => setChartType("bar")}>Bar</button>
        <button className="px-3 py-1 bg-blue-500 text-white rounded" onClick={() => setChartType("line")}>Line</button>
        <button className="px-3 py-1 bg-blue-500 text-white rounded" onClick={() => setChartType("pie")}>Pie</button>
      </div>
      <input
        type="number"
        placeholder="Set Sales Threshold"
        className="border p-2 mb-4 w-full"
        onChange={(e) => setThreshold(Number(e.target.value))}
      />
      <ResponsiveContainer width="100%" height={400}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
}
