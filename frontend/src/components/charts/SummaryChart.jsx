import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import apiClient from "../../api/client";

const SummaryChart = () => {
  const [data, setData] = useState([]);
  const [unit, setUnit] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await apiClient.get("/charts/summary-chart");
        setData(res.data.data || []);
        setUnit(res.data.unit || "");
      } catch (err) {
        console.error(err);
        setError("Failed to load summary chart data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading summary chart...</p>;
  if (error)
    return (
      <p role="alert" style={{ color: "red" }}>
        {error}
      </p>
    );

  return (
    <section aria-label="Summary chart: Private AI investment by country">
      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer>
          <BarChart
            data={data}
            margin={{ top: 8, right: 16, bottom: 8, left: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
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

export default SummaryChart;
