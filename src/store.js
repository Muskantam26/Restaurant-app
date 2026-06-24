import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './features/themeSlice';
import cartReducer from './features/cartSlice';
import bookingReducer from './features/bookingSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    cart: cartReducer,
    booking: bookingReducer,
  },
});

export default store;
