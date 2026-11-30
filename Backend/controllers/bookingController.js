const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
  try {
    const { table, startTime, endTime } = req.body;
    const start = new Date(startTime);
    const end = new Date(endTime);

    if (end <= start) {
      return res.status(400).json({ success: false, message: 'End time must be after start time' });
    }

    const conflict = await Booking.findOne({
      table,
      status: 'confirmed',
      startTime: { $lt: end },
      endTime: { $gt: start },
    });

    if (conflict) {
      return res.status(409).json({
        success: false,
        message: 'Conflict: This table is already booked during the selected time slot',
      });
    }

    const booking = await Booking.create({
      user: req.user._id,
      table,
      startTime: start,
      endTime: end,
    });

    res.status(201).json({
      success: true,
      data: booking,
      message: 'Table booked successfully',
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getBookings = async (req, res) => {
  try {
    const filter = req.user.role === 'member' ? { user: req.user._id } : {};
    const bookings = await Booking.find(filter)
      .populate('table', 'number type normalRate')
      .populate('user', 'name phone')
      .sort({ startTime: 1 });

    res.status(200).json({ success: true, data: bookings, message: 'Bookings fetched' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
