import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import apiClient from "../../api/client";

const ReportsChart = () => {
  const [data, setData] = useState([]);
  const [unit, setUnit] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await apiClient.get("/charts/reports-chart");
        setData(res.data.data || []);
        setUnit(res.data.unit || "");
      } catch (err) {
        console.error(err);
        setError("Failed to load reports chart data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading reports chart...</p>;
  if (error)
    return (
      <p role="alert" style={{ color: "red" }}>
        {error}
      </p>
    );

  return (
    <section aria-label="Reports chart: Organizations using AI by year">
      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{ top: 8, right: 16, bottom: 8, left: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      {unit && (
        <p className="muted" style={{ marginTop: "0.5rem" }}>
          Values shown in {unit}.
        </p>
      )}
    </section>
  );
};

export default ReportsChart;
