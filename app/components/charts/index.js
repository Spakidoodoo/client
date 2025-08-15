import { Bar, Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const LineChart = ({ data, xKey, yKey, color = '#8b5cf6' }) => {
  const chartData = {
    labels: data.map(item => item[xKey]),
    datasets: [
      {
        label: 'Plays',
        data: data.map(item => item[yKey]),
        borderColor: color,
        backgroundColor: `${color}20`,
        tension: 0.3,
        fill: true,
        pointRadius: 0
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false
        },
        ticks: {
          color: '#9CA3AF'
        }
      },
      y: {
        grid: {
          color: '#374151',
          drawBorder: false
        },
        ticks: {
          color: '#9CA3AF'
        }
      }
    }
  };

  return <Line data={chartData} options={options} />;
};

export const BarChart = ({ data, xKey, yKey, color = '#8b5cf6', horizontal = false }) => {
  const chartData = {
    labels: data.map(item => item[xKey]),
    datasets: [
      {
        label: 'Count',
        data: data.map(item => item[yKey]),
        backgroundColor: color,
        borderRadius: 4
      }
    ]
  };

  const options = {
    indexAxis: horizontal ? 'y' : 'x',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false
        },
        ticks: {
          color: '#9CA3AF'
        }
      },
      y: {
        grid: {
          color: '#374151',
          drawBorder: false
        },
        ticks: {
          color: '#9CA3AF'
        }
      }
    }
  };

  return <Bar data={chartData} options={options} />;
};

export const PieChart = ({ data, nameKey, valueKey, colors }) => {
  const chartData = {
    labels: data.map(item => item[nameKey]),
    datasets: [
      {
        data: data.map(item => item[valueKey]),
        backgroundColor: colors,
        borderWidth: 0
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#9CA3AF',
          padding: 20,
          boxWidth: 12,
          font: {
            size: 12
          }
        }
      }
    }
  };

  return <Pie data={chartData} options={options} />;
};