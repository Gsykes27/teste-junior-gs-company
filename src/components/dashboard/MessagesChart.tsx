"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface MessagesChartProps {
  sent: number;
  received: number;
}

export function MessagesChart({ sent, received }: MessagesChartProps) {
  const data = {
    labels: ["Enviadas", "Recebidas"],
    datasets: [
      {
        data: [sent, received],
        backgroundColor: ["#3b82f6", "#22c55e"],
        borderRadius: 6,
        barThickness: 60,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: { raw: unknown }) => `${context.raw} mensagens`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "#f3f4f6",
        },
        ticks: {
          stepSize: Math.ceil(Math.max(sent, received) / 5),
        },
      },
    },
  };

  return (
    <div className="h-48">
      <Bar data={data} options={options} />
    </div>
  );
}
