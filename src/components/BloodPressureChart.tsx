import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { DiagnosisHistory } from '../services/patientService';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface BloodPressureChartProps {
  readings: DiagnosisHistory[];
}

const BloodPressureChart: React.FC<BloodPressureChartProps> = ({ readings }) => {
  // Prepare data for Chart.js
  const chartData = {
    labels: readings.map(reading => {
      return `${reading.month} ${reading.year}`;
    }),
    datasets: [
      {
        label: 'Systolic',
        data: readings.map(reading => reading.blood_pressure.systolic.value),
        borderColor: '#e74c3c',
        backgroundColor: 'rgba(231, 76, 60, 0.1)',
        borderWidth: 3,
        pointBackgroundColor: '#e74c3c',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
        fill: false
      },
      {
        label: 'Diastolic',
        data: readings.map(reading => reading.blood_pressure.diastolic.value),
        borderColor: '#3498db',
        backgroundColor: 'rgba(52, 152, 219, 0.1)',
        borderWidth: 3,
        pointBackgroundColor: '#3498db',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
        fill: false
      }
    ]
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 14,
            weight: 'normal'
          }
        }
      },
      title: {
        display: false
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: '#ffffff',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
        callbacks: {
          title: (context) => {
            const index = context[0].dataIndex;
            const reading = readings[index];
            return `${reading.month} ${reading.year}`;
          },
          label: (context) => {
            return `${context.dataset.label}: ${context.parsed.y} mmHg`;
          }
        }
      }
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Date',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          display: true,
          color: 'rgba(0, 0, 0, 0.1)'
        },
        ticks: {
          font: {
            size: 12
          }
        }
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'Blood Pressure (mmHg)',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        min: 60,
        max: 140,
        grid: {
          display: true,
          color: 'rgba(0, 0, 0, 0.1)'
        },
        ticks: {
          stepSize: 10,
          font: {
            size: 12
          }
        }
      }
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    },
    elements: {
      point: {
        hoverBackgroundColor: '#ffffff'
      }
    }
  };

  if (readings.length === 0) {
    return (
      <div className="chart-container">
        <div className="no-data-message">
          <p>No blood pressure readings available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <div className="chart-wrapper">
        <Line data={chartData} options={options} />
      </div>
      <div className="chart-summary">
        <div className="summary-stats">
          <div className="stat-item">
            <span className="stat-label">Average Systolic:</span>
            <span className="stat-value systolic">
              {Math.round(readings.reduce((sum, r) => sum + r.blood_pressure.systolic.value, 0) / readings.length)} mmHg
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Average Diastolic:</span>
            <span className="stat-value diastolic">
              {Math.round(readings.reduce((sum, r) => sum + r.blood_pressure.diastolic.value, 0) / readings.length)} mmHg
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Total Readings:</span>
            <span className="stat-value">{readings.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BloodPressureChart;