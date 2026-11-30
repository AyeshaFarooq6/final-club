const mongoose = require('mongoose');

const tableSchema = new mongoose.Schema(
  {
    number: {
      type: Number,
      required: [true, 'Table number is required'],
      unique: true,
    },
    type: {
      type: String,
      enum: ['snooker', 'pool'],
      default: 'snooker',
    },
    size: {
      type: String,
      enum: ['6ft', '10ft', '12ft'],
      default: '12ft',
    },
    normalRate: {
      type: Number,
      required: [true, 'Normal hourly rate in PKR is required'],
    },
    peakRate: {
      type: Number,
      required: [true, 'Peak hourly rate in PKR is required'],
    },
    status: {
      type: String,
      enum: ['available', 'booked', 'occupied', 'maintenance'],
      default: 'available',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Table', tableSchema);
