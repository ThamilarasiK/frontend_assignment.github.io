import React, { useRef } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChart = ({ data, onCitySelect }) => {
  const chartRef = useRef();

  if (!data || Object.keys(data).length === 0)
    return <p>No city data available</p>;

  const labels = Object.keys(data);
  const populations = Object.values(data);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Population",
        data: populations,
        backgroundColor: "rgba(54, 162, 235, 0.6)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
        hoverBackgroundColor: "rgba(54, 162, 235, 0.8)",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.formattedValue} people`,
        },
      },
    },
    onClick: (evt) => {
      const chart = chartRef.current;
      if (!chart) return;

      // Get the clicked bar element
      const points = chart.getElementsAtEventForMode(
        evt,
        "nearest",
        { intersect: true },
        true
      );

      if (!points.length) {
        // Clicked outside bars — reset to all
        onCitySelect(null);
        return;
      }

      // Get clicked city
      const cityIndex = points[0].index;
      const cityName = labels[cityIndex];
      onCitySelect(cityName);
    },
    animation: {
      duration: 800,
      easing: "easeOutQuart",
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: "#333" },
      },
      x: {
        ticks: { color: "#333" },
      },
    },
  };

  return (
    <div
      style={{
        width: "80%",
        margin: "20px auto",
        cursor: "pointer",
        transition: "transform 0.2s ease",
      }}
    >
      <Bar ref={chartRef} data={chartData} options={chartOptions} />
      {/* <h3>
        Total Population:{" "}
        {populations
          .reduce((sum, val) => sum + (val || 0), 0)
          .toLocaleString()}
      </h3>
      */}
    </div>
  );
};

export default BarChart;
