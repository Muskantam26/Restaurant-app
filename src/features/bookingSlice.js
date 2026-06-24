import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  bookings: [],
  latestBooking: null,
  success: false,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    createBooking(state, action) {
      const bookingId = 'RES-' + Math.floor(100000 + Math.random() * 900000);
      const bookingData = {
        id: bookingId,
        ...action.payload,
        createdAt: new Date().toISOString(),
      };
      state.bookings.push(bookingData);
      state.latestBooking = bookingData;
      state.success = true;
    },
    resetBookingStatus(state) {
      state.success = false;
    },
    clearBookingHistory(state) {
      state.bookings = [];
      state.latestBooking = null;
      state.success = false;
    }
  },
});

export const { createBooking, resetBookingStatus, clearBookingHistory } = bookingSlice.actions;
export default bookingSlice.reducer;
