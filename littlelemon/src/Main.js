import { useEffect, useReducer } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Homepage from "./Homepage";
import BookingPage from "./BookingPage";
import ConfirmedBooking from "./ConfirmedBooking";

// fetchAPI is provided globally by the API script loaded in public/index.html.
export const initializeTimes = () => window.fetchAPI(new Date());

export const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      return window.fetchAPI(new Date(action.date));
    default:
      return state;
  }
};

function Main() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    undefined,
    initializeTimes
  );

  const submitForm = (formData) => {
    if (window.submitAPI(formData)) {
      navigate("/confirmed");
    }
  };

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <main id="main-content">
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route
          path="/booking"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
            />
          }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
      </Routes>
    </main>
  );
}

export default Main;
