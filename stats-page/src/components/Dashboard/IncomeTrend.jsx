import React from 'react';
import { Line } from 'react-chartjs-2';
import { FaEdit, FaTrash } from 'react-icons/fa'; // Import icons
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { incomeTrendData } from '../../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'bottom',
    },
    title: {
      display: true,
      text: 'Your monthly income and growth for the last 6 months.',
    },
  },
  scales: {
    y: {
      type: 'linear',
      display: true,
      position: 'left',
      ticks: {
        callback: function (value) {
          return '$' + value / 1000 + 'k';
        },
      },
    },
    y1: {
      type: 'linear',
      display: true,
      position: 'right',
      grid: {
        drawOnChartArea: false,
      },
      ticks: {
        callback: function (value) {
          return value + '%';
        },
      },
    },
  },
};

const IncomeTrend = () => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md my-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold">Income Trend</h2>
        <div className="flex gap-2">
          {/* Add icons based on the row's status */}
          <button className="text-gray-400 hover:text-gray-600">
            <FaEdit className="w-4 h-4" />
          </button>
          <button className="text-gray-400 hover:text-gray-600">
            <FaTrash className="w-4 h-4" />
          </button>
        </div>
      </div>
      <Line data={incomeTrendData} options={options} />
    </div>
  );
};

export default IncomeTrend;
