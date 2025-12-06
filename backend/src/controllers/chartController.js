const ChartData = require('../models/ChartData');

// Seed data from the AI Index report (values in billions / percent)
const summarySeed = [
  { chartKey: 'summary', label: 'United States', value: 109.1, order: 1, unit: 'USD billions' },
  { chartKey: 'summary', label: 'China', value: 9.3, order: 2, unit: 'USD billions' },
  { chartKey: 'summary', label: 'United Kingdom', value: 4.5, order: 3, unit: 'USD billions' },
];

const reportsSeed = [
  { chartKey: 'reports', label: '2023', value: 55, order: 1, unit: 'percent' },
  { chartKey: 'reports', label: '2024', value: 78, order: 2, unit: 'percent' },
];

const ensureSeeded = async (chartKey, seed) => {
  const existing = await ChartData.find({ chartKey });
  if (existing.length === 0) {
    await ChartData.insertMany(seed);
  }
};

const getSummaryChart = async (req, res) => {
  try {
    await ensureSeeded('summary', summarySeed);
    const data = await ChartData.find({ chartKey: 'summary' }).sort('order');
    return res.json({
      chartKey: 'summary',
      title: 'Private AI Investment by Country (2024)',
      unit: 'USD billions',
      data,
    });
  } catch (err) {
    console.error('Error fetching summary chart:', err);
    return res.status(500).json({ message: 'Failed to load summary chart data.' });
  }
};

const getReportsChart = async (req, res) => {
  try {
    await ensureSeeded('reports', reportsSeed);
    const data = await ChartData.find({ chartKey: 'reports' }).sort('order');
    return res.json({
      chartKey: 'reports',
      title: 'Organizations Using AI (2023–2024)',
      unit: 'percent',
      data,
    });
  } catch (err) {
    console.error('Error fetching reports chart:', err);
    return res.status(500).json({ message: 'Failed to load reports chart data.' });
  }
};

module.exports = {
  getSummaryChart,
  getReportsChart,
};
