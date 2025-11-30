'use client';

import { Bar, Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const PerformanceChart = ({ type, data, title }) => {
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#9ca3af', // gray-400
        },
      },
      title: {
        display: true,
        text: title,
        color: '#ffffff', // white
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#9ca3af', // gray-400
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
      y: {
        ticks: {
          color: '#9ca3af', // gray-400
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
    },
  };

  const chartData = {
    labels: data.labels,
    datasets: data.datasets.map(dataset => ({
      ...dataset,
      borderColor: dataset.borderColor || 'rgba(96, 165, 250, 1)', // blue-400
      backgroundColor: dataset.backgroundColor || 'rgba(96, 165, 250, 0.5)',
    })),
  };

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return <Bar options={chartOptions} data={chartData} />;
      case 'line':
        return <Line options={chartOptions} data={chartData} />;
      case 'pie':
        return <Pie options={chartOptions} data={chartData} />;
      default:
        return <Bar options={chartOptions} data={chartData} />;
    }
  };

  return (
    <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
      <div className="h-64">
        {renderChart()}
      </div>
    </div>
  );
};

export default PerformanceChart;