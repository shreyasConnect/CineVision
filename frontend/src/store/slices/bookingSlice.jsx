import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { bookingAPI } from '../../services/api';

// Async thunks
export const createBooking = createAsyncThunk(
  'booking/createBooking',
  async (bookingData, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const response = await bookingAPI.createBooking({
        ...bookingData,
        userId: auth.user.id,
        userEmail: auth.user.email,
        userName: auth.user.username,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Booking failed');
    }
  }
);

export const fetchUserBookings = createAsyncThunk(
  'booking/fetchUserBookings',
  async (_, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const response = await bookingAPI.getUserBookings(auth.user.id);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch bookings');
    }
  }
);

const initialState = {
  selectedMovie: null,
  selectedCinema: '',
  selectedCity: '',
  selectedDate: '',
  selectedTime: '',
  selectedSeats: [],
  ticketType: 'adult',
  totalAmount: 0,
  bookingStep: 1, // 1: Movie, 2: Cinema, 3: Seats, 4: Payment, 5: Confirmation
  isLoading: false,
  error: null,
  bookings: [],
  paymentInfo: {
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
  },
  cities: [
    'New York',
    'Los Angeles',
    'Chicago',
    'Houston',
    'Phoenix',
    'Philadelphia',
    'San Antonio',
    'San Diego',
    'Dallas',
    'San Jose',
  ],
  cinemas: {
    'New York': ['AMC Times Square', 'Regal Union Square', 'Cinemark 42nd Street'],
    'Los Angeles': ['AMC Century City', 'Regal LA Live', 'Cinemark Baldwin Hills'],
    'Chicago': ['AMC River East', 'Regal City North', 'Cinemark Evanston'],
    'Houston': ['AMC Gulf Pointe', 'Regal West Oaks', 'Cinemark Memorial City'],
    'Phoenix': ['AMC Desert Ridge', 'Regal Arrowhead', 'Cinemark Mesa Grand'],
  },
  showtimes: ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM', '10:00 PM'],
  seatPrices: {
    adult: 15.00,
    student: 12.00,
    child: 8.00,
  },
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setSelectedMovie: (state, action) => {
      state.selectedMovie = action.payload;
    },
    setSelectedCinema: (state, action) => {
      state.selectedCinema = action.payload;
    },
    setSelectedCity: (state, action) => {
      state.selectedCity = action.payload;
      state.selectedCinema = '';
    },
    setSelectedDate: (state, action) => {
      state.selectedDate = action.payload;
    },
    setSelectedTime: (state, action) => {
      state.selectedTime = action.payload;
    },
    setSelectedSeats: (state, action) => {
      state.selectedSeats = action.payload;
      state.totalAmount = action.payload.length * state.seatPrices[state.ticketType];
    },
    setTicketType: (state, action) => {
      state.ticketType = action.payload;
      state.totalAmount = state.selectedSeats.length * state.seatPrices[action.payload];
    },
    setBookingStep: (state, action) => {
      state.bookingStep = action.payload;
    },
    nextStep: (state) => {
      state.bookingStep += 1;
    },
    prevStep: (state) => {
      state.bookingStep -= 1;
    },
    setPaymentInfo: (state, action) => {
      state.paymentInfo = { ...state.paymentInfo, ...action.payload };
    },
    clearBooking: (state) => {
      state.selectedMovie = null;
      state.selectedCinema = '';
      state.selectedCity = '';
      state.selectedDate = '';
      state.selectedTime = '';
      state.selectedSeats = [];
      state.ticketType = 'adult';
      state.totalAmount = 0;
      state.bookingStep = 1;
      state.paymentInfo = {
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardholderName: '',
      };
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Booking
      .addCase(createBooking.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bookingStep = 5; // Move to confirmation step
        state.error = null;
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch User Bookings
      .addCase(fetchUserBookings.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserBookings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bookings = action.payload;
        state.error = null;
      })
      .addCase(fetchUserBookings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setSelectedMovie,
  setSelectedCinema,
  setSelectedCity,
  setSelectedDate,
  setSelectedTime,
  setSelectedSeats,
  setTicketType,
  setBookingStep,
  nextStep,
  prevStep,
  setPaymentInfo,
  clearBooking,
  clearError,
} = bookingSlice.actions;
export default bookingSlice.reducer;
