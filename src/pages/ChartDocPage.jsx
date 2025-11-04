import React from 'react'
import PieChart from '../components/molecules/PieChart'
import AreaChart from '../components/molecules/AreaChart'
import { HorizontalBarChart } from '../components/molecules/HorizontalBarChart'
import RadialChart from '../components/molecules/RadialChart'

function ChartDocPage() {
  // Sample data for demos
  const pieData = [44, 55, 13, 43, 22]
  const pieLabels = ['Team A', 'Team B', 'Team C', 'Team D', 'Team E']

  const areaData = [31, 40, 28, 51, 42, 109, 100]
  const areaCategories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']

  const horizontalBarData = [
    { name: 'Category 1', value: 85, color: '#1f77b4' },
    { name: 'Category 2', value: 70, color: '#ff7f0e' },
    { name: 'Category 3', value: 60, color: '#2ca02c' },
    { name: 'Category 4', value: 45, color: '#d62728' }
  ]

  // Move code examples into strings
  const importSnippet = `import PieChart from '../components/molecules/PieChart'
import AreaChart from '../components/molecules/AreaChart'
import { HorizontalBarChart } from '../components/molecules/HorizontalBarChart'
import RadialChart from '../components/molecules/RadialChart'`

  const pieChartUsageSnippet = `const Component = () => {
  const data = [44, 55, 13, 43, 22]
  const labels = ['Team A', 'Team B', 'Team C', 'Team D', 'Team E']

  return (
    <PieChart
      data={data}
      labels={labels}
      height={300}
      colors={['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd']}
    />
  )
}`

  const areaChartUsageSnippet = `const Component = () => {
  const data = [31, 40, 28, 51, 42, 109, 100]
  const categories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']

  return (
    <AreaChart
      data={data}
      categories={categories}
      height={200}
      colors={['#71DD37']}
    />
  )
}`

  const horizontalBarChartUsageSnippet = `const Component = () => {
  const data = [
    { name: 'Category 1', value: 85, color: '#1f77b4' },
    { name: 'Category 2', value: 70, color: '#ff7f0e' },
    { name: 'Category 3', value: 60, color: '#2ca02c' },
    { name: 'Category 4', value: 45, color: '#d62728' }
  ]

  return (
    <HorizontalBarChart
      data={data}
      height={300}
    />
  )
}`

  const radialChartUsageSnippet = `const Component = () => {
  return (
    <RadialChart
      value={75}
      label="Progress"
      height={200}
      color="#9155fd"
    />
  )
}`

  return (
    <div className="h-full">
      <div className="space-y-8 p-6 max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
            Chart Documentation
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Interactive chart components powered by ApexCharts for data visualization
          </p>
        </div>

        {/* Quick Demo Charts */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-blue-800 dark:text-blue-300 mb-4">
            Quick Demo
          </h2>
          <div className="space-y-8">
            {/* Donut Chart */}
            <div>
              <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 mb-2">Donut Chart</h3>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <PieChart data={pieData} labels={pieLabels} />
              </div>
            </div>

            {/* Area Chart */}
            <div>
              <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 mb-2">Area Chart</h3>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <AreaChart data={areaData} categories={areaCategories} height={150} />
              </div>
            </div>

            {/* Horizontal Bar Chart */}
            <div>
              <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 mb-2">Horizontal Bar Chart</h3>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <HorizontalBarChart data={horizontalBarData} />
              </div>
            </div>

            {/* Radial Chart */}
            <div>
              <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 mb-2">Radial Chart</h3>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 flex justify-center">
                <RadialChart value={75} label="Progress" />
              </div>
            </div>
          </div>
        </div>

        {/* Chart Types Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
            Chart Types
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Donut Chart */}
            <div className="border border-blue-200 dark:border-blue-800 rounded-lg p-4 bg-blue-50 dark:bg-blue-900/20">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full mr-2"></div>
                <span className="font-medium text-blue-800 dark:text-blue-300">Donut Chart</span>
              </div>
              <p className="text-sm text-blue-700 dark:text-blue-400">
                Circular chart with a hollow center for proportional data
              </p>
              <div className="mt-2 text-xs text-blue-600 dark:text-blue-500">
                Best for: Percentage distributions, categorical data with center space
              </div>
            </div>

            {/* Area Chart */}
            <div className="border border-green-200 dark:border-green-800 rounded-lg p-4 bg-green-50 dark:bg-green-900/20">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-green-500 rounded-full mr-2"></div>
                <span className="font-medium text-green-800 dark:text-green-300">Area Chart</span>
              </div>
              <p className="text-sm text-green-700 dark:text-green-400">
                Line chart with filled area underneath for trends over time
              </p>
              <div className="mt-2 text-xs text-green-600 dark:text-green-500">
                Best for: Time series, continuous data
              </div>
            </div>

            {/* Horizontal Bar Chart */}
            <div className="border border-purple-200 dark:border-purple-800 rounded-lg p-4 bg-purple-50 dark:bg-purple-900/20">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-purple-500 rounded-full mr-2"></div>
                <span className="font-medium text-purple-800 dark:text-purple-300">Horizontal Bar Chart</span>
              </div>
              <p className="text-sm text-purple-700 dark:text-purple-400">
                Bars oriented horizontally for comparing categories
              </p>
              <div className="mt-2 text-xs text-purple-600 dark:text-purple-500">
                Best for: Category comparisons, rankings
              </div>
            </div>

            {/* Radial Chart */}
            <div className="border border-orange-200 dark:border-orange-800 rounded-lg p-4 bg-orange-50 dark:bg-orange-900/20">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-orange-500 rounded-full mr-2"></div>
                <span className="font-medium text-orange-800 dark:text-orange-300">Radial Chart</span>
              </div>
              <p className="text-sm text-orange-700 dark:text-orange-400">
                Circular progress indicator for single value representation
              </p>
              <div className="mt-2 text-xs text-orange-600 dark:text-orange-500">
                Best for: Progress indicators, KPIs
              </div>
            </div>
          </div>
        </div>

        {/* Usage Documentation */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
            Cara Penggunaan
          </h2>

          <div className="space-y-6">
            {/* Import */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                1. Import Components
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{importSnippet}</code>
              </pre>
            </div>

            {/* Donut Chart Usage */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                2. Donut Chart
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{pieChartUsageSnippet}</code>
              </pre>
            </div>

            {/* Area Chart Usage */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                3. Area Chart
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{areaChartUsageSnippet}</code>
              </pre>
            </div>

            {/* Horizontal Bar Chart Usage */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                4. Horizontal Bar Chart
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{horizontalBarChartUsageSnippet}</code>
              </pre>
            </div>

            {/* Radial Chart Usage */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
                5. Radial Chart
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-700 rounded p-4 text-sm overflow-x-auto">
                <code>{radialChartUsageSnippet}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* API Reference */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
            API Reference
          </h2>

          <div className="space-y-6">
            {/* PieChart Props */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                PieChart (Donut) Props
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>data</code> (array) - Array of numbers representing chart values (required)</li>
                <li><code>labels</code> (array) - Array of strings for chart labels (required)</li>
                <li><code>height</code> (number) - Chart height in pixels (default: 300)</li>
                <li><code>colors</code> (array) - Array of color strings (default: predefined colors)</li>
              </ul>
            </div>

            {/* AreaChart Props */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                AreaChart Props
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>data</code> (array) - Array of numbers for chart data (required)</li>
                <li><code>categories</code> (array) - Array of strings for x-axis categories (required)</li>
                <li><code>height</code> (number) - Chart height in pixels (default: 80)</li>
                <li><code>colors</code> (array) - Array of color strings (default: ['#71DD37'])</li>
              </ul>
            </div>

            {/* HorizontalBarChart Props */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                HorizontalBarChart Props
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>data</code> (array) - Array of objects with name, value, color (required)</li>
                <li><code>height</code> (number) - Chart height in pixels (default: 300)</li>
              </ul>
            </div>

            {/* RadialChart Props */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
                RadialChart Props
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li><code>value</code> (number) - Value between 0-100 (required)</li>
                <li><code>label</code> (string) - Label for the chart (required)</li>
                <li><code>height</code> (number) - Chart height in pixels (default: 200)</li>
                <li><code>color</code> (string) - Color for the chart (default: '#9155fd')</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChartDocPage
