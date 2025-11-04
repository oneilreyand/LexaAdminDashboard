import React from 'react';
import ReactApexChart from 'react-apexcharts';

const PieChart = ({ data, labels, height = 300, colors = ['rgb(29, 160, 255)', 'rgb(29, 160, 255)', '#10B981', '#F59E0B', '#EF4444'] }) => {
  const options = {
    chart: {
      type: 'donut',
    },
    labels: labels,
    colors: colors,
    legend: {
      position: 'bottom'
    },
    tooltip: {
      y: {
        formatter: function (val) {
          return val + "%"
        }
      }
    },
    plotOptions: {
      pie: {
        donut: {
          size: '65%'
        }
      }
    },
    responsive: [{
      breakpoint: 480,
      options: {
        chart: {
          width: 200
        },
        legend: {
          position: 'bottom'
        }
      }
    }]
  };

  const series = data;

  return (
    <ReactApexChart
      options={options}
      series={series}
      type="donut"
      height={height}
    />
  );
};

export default PieChart;
