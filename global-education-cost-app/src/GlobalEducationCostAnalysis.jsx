import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import Plotly from 'plotly.js-dist-min';
import createPlotlyComponent from 'react-plotly.js/factory';
import { FallingPattern } from './components/FallingPattern';

const PlotFactory = createPlotlyComponent.default || createPlotlyComponent;
const Plot = PlotFactory(Plotly);

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const wrapLabel = (label) => {
  if (label.length <= 16) return label;
  const words = label.split(' ');
  const lines = [];
  let currentLine = words[0];
  for (let i = 1; i < words.length; i++) {
    if (currentLine.length + words[i].length + 1 <= 16) {
      currentLine += ' ' + words[i];
    } else {
      lines.push(currentLine);
      currentLine = words[i];
    }
  }
  lines.push(currentLine);
  return lines;
};

const standardTooltipPlugin = {
  callbacks: {
    title: function (tooltipItems) {
      const item = tooltipItems[0];
      let label = item.chart.data.labels[item.dataIndex];
      return Array.isArray(label) ? label.join(' ') : label;
    },
  },
};

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'top', labels: { font: { family: 'Inter', size: 12 } } },
    tooltip: standardTooltipPlugin,
  },
  scales: {
    y: { beginAtZero: true, grid: { color: '#e2e8f0' } },
    x: { grid: { display: false } },
  },
};

const rawLabels = [
  'Lowest Budget Education',
  'Average Budget Education Cost',
  'Top Ranked World Class Education',
];
const processedLabels = rawLabels.map(wrapLabel);

const myColor = '#10B981';
const ukColor = '#1E3A8A';
const caColor = '#F59E0B';
const auColor = '#3B82F6';

const GlobalEducationCostAnalysis = () => {
  // Chart 1: Total Cost Data
  const totalCostData = {
    labels: ['Malaysia', 'United Kingdom', 'Canada', 'Australia'],
    datasets: [
      {
        label: 'Total Annual Cost (USD)',
        data: [11000, 36000, 32000, 40000],
        backgroundColor: [myColor, ukColor, caColor, auColor],
        borderRadius: 6,
      },
    ],
  };

  const totalCostOptions = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: standardTooltipPlugin },
    scales: { x: { beginAtZero: true }, y: { grid: { display: false } } },
  };

  // Tuition Charts Data
  const myVsUkData = {
    labels: processedLabels,
    datasets: [
      { label: 'Malaysia (USD)', data: [3500, 6000, 12000], backgroundColor: myColor, borderRadius: 4 },
      { label: 'UK (USD)', data: [15000, 22000, 45000], backgroundColor: ukColor, borderRadius: 4 },
    ],
  };

  const myVsCaData = {
    labels: processedLabels,
    datasets: [
      { label: 'Malaysia (USD)', data: [3500, 6000, 12000], backgroundColor: myColor, borderRadius: 4 },
      { label: 'Canada (USD)', data: [12000, 18000, 38000], backgroundColor: caColor, borderRadius: 4 },
    ],
  };

  const myVsAuData = {
    labels: processedLabels,
    datasets: [
      { label: 'Malaysia (USD)', data: [3500, 6000, 12000], backgroundColor: myColor, borderRadius: 4 },
      { label: 'Australia (USD)', data: [16000, 24000, 42000], backgroundColor: auColor, borderRadius: 4 },
    ],
  };

  // Living Cost Data
  const livingCostData = {
    labels: ['Malaysia', 'United Kingdom', 'Canada', 'Australia'],
    datasets: [
      { label: 'Accommodation', data: [2400, 8500, 7500, 9500], backgroundColor: '#1E3A8A' },
      { label: 'Food & Utilities', data: [2200, 5900, 5300, 6700], backgroundColor: '#3B82F6' },
      { label: 'Other Expenses', data: [400, 1600, 1200, 1800], backgroundColor: '#93C5FD' },
    ],
  };

  const livingCostOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true } },
    plugins: { tooltip: standardTooltipPlugin },
  };

  // Plotly Scatter Data
  const trace1 = {
    x: [11000, 36000, 32000, 40000],
    y: [78, 95, 88, 91],
    text: ['Malaysia', 'UK', 'Canada', 'Australia'],
    mode: 'markers+text',
    type: 'scattergl',
    textposition: 'top center',
    textfont: { family: 'Inter', size: 14, color: '#0F172A', weight: 'bold' },
    marker: {
      size: 40,
      color: [myColor, ukColor, caColor, auColor],
      opacity: 1,
      line: { color: '#ffffff', width: 2 },
    },
    hovertemplate: '<b>%{text}</b><br>Annual Cost: $%{x}<br>Recognition: %{y}/100<extra></extra>',
  };

  const plotlyLayout = {
    xaxis: {
      title: 'Total Annual Cost (USD)',
      range: [0, 55000],
      gridcolor: '#f1f5f9',
      tickfont: { family: 'Inter' },
    },
    yaxis: {
      title: 'Global Recognition Index (0 - 100)',
      range: [0, 115],
      gridcolor: '#f1f5f9',
      tickfont: { family: 'Inter' },
    },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    margin: { t: 50, l: 60, r: 60, b: 60 },
    hovermode: 'closest',
    autosize: true,
  };

  return (
    <div className="antialiased selection:bg-blue-200 selection:text-blue-900 relative min-h-screen">
      {/* Global Background Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <FallingPattern 
          color="#3B82F6" 
          backgroundColor="#ffffff" 
          duration={100}
          density={1.5}
          blurIntensity="0.5em"
        />
      </div>

      <div className="relative z-10">
        <header className="relative min-h-screen flex flex-col justify-center text-black">
          <div className="max-w-7xl mx-auto text-center px-4 md:px-8">
            <div className="inline-block bg-[#F59E0B] text-[#0F172A] px-4 py-1 rounded-full font-bold text-sm tracking-wider mb-4 uppercase shadow-sm">
              Data Intelligence Report
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-black">
              The Global Education <span className="text-[#3B82F6]">Cost Divide</span>
            </h1>
            <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto text-gray-600 mb-8">
              A comprehensive analysis mapping the financial realities of higher education: Malaysia vs. UK, Canada, and Australia.
            </p>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <section className="mb-16 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-[#1E3A8A]">Executive Summary</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            As global mobility in higher education increases, Malaysia is rapidly emerging as a premier global hub. This report benchmarks costs across three distinct tiers:{' '}
            <strong>Lowest Budget</strong>, <strong>Average Budget</strong>, and{' '}
            <strong>Top Ranked World Class</strong> education.
          </p>
        </section>

        {/* Baseline Overview */}
        <section className="mb-20">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 border border-gray-100">
            <h3 className="text-2xl font-bold mb-2 text-[#1E3A8A]">
              Baseline Comparison: Total Annual Expenditure
            </h3>
            <p className="text-gray-600 mb-8">Combined average annual cost (Tuition + Living) in USD.</p>
            <div className="chart-container h-[400px]">
              <Bar data={totalCostData} options={totalCostOptions} />
            </div>
          </div>
        </section>

        {/* Tuition Fee Comparison */}
        <section className="mb-20">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-[#1E3A8A] mb-4">Detailed Tuition Fee Hierarchies</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Comparing the three budget tiers across major international destinations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-2xl shadow-xl p-6 border-t-4 border-[#1E3A8A]">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
                Malaysia vs UK 
                <img src="https://flagcdn.com/w40/my.png" alt="Malaysia" className="h-6 w-auto inline-block" />
                /
                <img src="https://flagcdn.com/w40/gb.png" alt="UK" className="h-6 w-auto inline-block" />
              </h3>
              <div className="chart-container">
                <Bar data={myVsUkData} options={commonOptions} />
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border-t-4 border-[#F59E0B]">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
                Malaysia vs Canada 
                <img src="https://flagcdn.com/w40/my.png" alt="Malaysia" className="h-6 w-auto inline-block" />
                /
                <img src="https://flagcdn.com/w40/ca.png" alt="Canada" className="h-6 w-auto inline-block" />
              </h3>
              <div className="chart-container">
                <Bar data={myVsCaData} options={commonOptions} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 border-t-4 border-[#3B82F6] max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-gray-800 mb-4 text-center flex items-center justify-center gap-2">
              Malaysia vs Australia 
              <img src="https://flagcdn.com/w40/my.png" alt="Malaysia" className="h-6 w-auto inline-block" />
              /
              <img src="https://flagcdn.com/w40/au.png" alt="Australia" className="h-6 w-auto inline-block" />
            </h3>
            <div className="chart-container md:h-[400px]">
              <Bar data={myVsAuData} options={commonOptions} />
            </div>
          </div>
        </section>

        {/* Living Costs */}
        <section className="mb-20 bg-gray-50 rounded-3xl p-6 md:p-12 border border-gray-200 shadow-inner">
          <h2 className="text-3xl font-bold text-center text-[#1E3A8A] mb-8">
            Annual Living Costs Breakdown
          </h2>
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="chart-container h-[450px]">
              <Bar data={livingCostData} options={livingCostOptions} />
            </div>
          </div>
        </section>

        {/* Value Proposition Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center text-[#1E3A8A] mb-4">
            Value Proposition: Cost vs. Global Recognition
          </h2>
          <p className="text-lg text-center text-gray-700 max-w-3xl mx-auto mb-10">
            This matrix highlights the Efficiency of Malaysia's educational model. While UK and Australia offer peak recognition, they sit on the extreme right of the cost axis. Malaysia offers high-tier recognition at a significantly lower entry cost.
          </p>

          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <div className="w-full h-[550px]">
              <Plot
                data={[trace1]}
                layout={plotlyLayout}
                config={{ displayModeBar: false, responsive: true }}
                style={{ width: '100%', height: '100%' }}
              />
            </div>
            <div className="mt-6 text-sm text-gray-500 text-center italic">
              Note: Axis ranges expanded to ensure 100% visibility of all country labels and peak data points.
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] rounded-3xl p-8 md:p-16 text-white text-center shadow-2xl relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Strategic Summary</h2>
          <p className="text-xl md:text-2xl font-light mb-10 max-w-4xl mx-auto">
            Malaysia provides a unique high-value proposition, offering world-class educational quality at approximately 30-40% of the cost of traditional Western destinations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              Quality Index: 78%
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              Cost Savings: ~65%
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              Global Hub Status
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <p>&copy; 2026 EUE Consultancy. All rights reserved.</p>
        </div>
      </footer>
      </div>
    </div>
  );
};

export default GlobalEducationCostAnalysis;