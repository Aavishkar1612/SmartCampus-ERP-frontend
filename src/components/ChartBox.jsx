import { Bar } from "react-chartjs-2"
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js"

ChartJS.register(BarElement, CategoryScale, LinearScale)

export default function ChartBox() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "Attendance %",
        data: [85, 90, 78, 88],
        backgroundColor: "#3b82f6",
      },
    ],
  }

  return <Bar data={data} />
}
