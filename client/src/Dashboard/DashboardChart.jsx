import { Bar } from "react-chartjs-2";
import "./DashboardChart.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export default function DashboardChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Income",
        data: [20000, 18000, 22000, 19000, 23000],
        backgroundColor: "#2563eb",
      },
      {
        label: "Expenses",
        data: [8000, 7000, 9000, 8500, 10000],
        backgroundColor: "#dc2626",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // مهم جدًا
  };

  return (
    <div className="chart-small">
      <Bar data={data} options={options} />
    </div>
  );
}
