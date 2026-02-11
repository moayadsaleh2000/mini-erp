import { useState, useEffect } from "react";
import "./DashboardChart.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";

export default function DashboardChart() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/invoices")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          // جلب آخر 3 فواتير فقط وترتيبها
          const lastThree = data.sort((a, b) => b.id - a.id).slice(0, 3);
          setInvoices(lastThree);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  const BAR_COLORS = ["#3b82f6", "#10b981", "#f59e0b"];
  const STATUS_COLORS = {
    paid: "#10b981",
    pending: "#f59e0b",
    unpaid: "#ef4444",
  };

  if (loading) return <div className="loading-state">Loading Charts...</div>;

  return (
    <div className="dashboard-combined-container">
      {/* الرسم الأول: الأعمدة */}
      <div className="chart-section">
        <h4 className="chart-title">Revenue: Last 3 Invoices</h4>
        <div className="chart-holder">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[...invoices].reverse()}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f1f5f9"
              />
              <XAxis
                dataKey="client"
                tick={{ fontSize: 12, fill: "#64748b" }}
              />
              <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
              <Tooltip cursor={{ fill: "#f8fafc" }} />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]} barSize={40}>
                {invoices.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={BAR_COLORS[index % BAR_COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <hr className="divider" />

      {/* الرسم الثاني (بديل الجدول): الدائرة */}
      <div className="chart-section">
        <h4 className="chart-title">Status Distribution</h4>
        <div className="chart-holder">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={invoices}
                dataKey="amount"
                nameKey="client"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                label
              >
                {invoices.map((entry, index) => (
                  <Cell
                    key={`cell-pie-${index}`}
                    fill={
                      STATUS_COLORS[entry.status?.toLowerCase()] || "#94a3b8"
                    }
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
