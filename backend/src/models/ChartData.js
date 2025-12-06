// src/models/ChartData.js
const mongoose = require('mongoose');

const chartDataSchema = new mongoose.Schema(
  {
    chartKey: {
      type: String,
      required: true,
      index: true, 
    },
    label: {
      type: String,
      required: true,
    },
    value: {
      type: Number,
      required: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    unit: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ChartData', chartDataSchema);
