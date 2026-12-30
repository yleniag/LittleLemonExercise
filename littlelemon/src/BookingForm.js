import { useEffect, useState } from "react";

const MIN_GUESTS = 1;
const MAX_GUESTS = 10;
const OCCASIONS = ["Birthday", "Anniversary"];

const getToday = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

export const validate = ({ date, time, guests, occasion }, availableTimes) => {
  const errors = {};

  if (!date) {
    errors.date = "Please choose a date.";
  } else if (date < getToday()) {
    errors.date = "The date cannot be in the past.";
  }

  if (!time || !availableTimes.includes(time)) {
    errors.time = "Please choose an available time.";
  }

  const guestsNumber = Number(guests);
  if (guests === "") {
    errors.guests = "Please enter the number of guests.";
  } else if (!Number.isInteger(guestsNumber)) {
    errors.guests = "The number of guests must be a whole number.";
  } else if (guestsNumber < MIN_GUESTS) {
    errors.guests = `At least ${MIN_GUESTS} guest is required.`;
  } else if (guestsNumber > MAX_GUESTS) {
    errors.guests = `A maximum of ${MAX_GUESTS} guests is allowed.`;
  }

  if (!OCCASIONS.includes(occasion)) {
    errors.occasion = "Please choose an occasion.";
  }

  return errors;
};

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState(availableTimes[0] ?? "");
  const [guests, setGuests] = useState("1");
  const [occasion, setOccasion] = useState("Birthday");
  const [touched, setTouched] = useState({});

  // Keep the selected time valid when the available times change.
  useEffect(() => {
    if (!availableTimes.includes(time)) {
      setTime(availableTimes[0] ?? "");
    }
  }, [availableTimes, time]);

  const errors = validate({ date, time, guests, occasion }, availableTimes);
  const isValid = Object.keys(errors).length === 0;

  const markTouched = (field) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const showError = (field) => touched[field] && errors[field];

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    if (selectedDate && selectedDate >= getToday()) {
      dispatch({ type: "UPDATE_TIMES", date: selectedDate });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ date: true, time: true, guests: true, occasion: true });
    if (!isValid) {
      return;
    }
    submitForm({ date, time, guests: Number(guests), occasion });
  };

  const fieldProps = (field) => ({
    "aria-invalid": showError(field) ? "true" : "false",
    "aria-describedby": showError(field) ? `${field}-error` : undefined,
    onBlur: () => markTouched(field),
  });

  const renderError = (field) =>
    showError(field) && (
      <span id={`${field}-error`} className="field-error" role="alert">
        {errors[field]}
      </span>
    );

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Table reservation"
    >
      <label htmlFor="res-date">Choose date</label>
      <input
        type="date"
        id="res-date"
        value={date}
        min={getToday()}
        onChange={handleDateChange}
        required
        {...fieldProps("date")}
      />
      {renderError("date")}

      <label htmlFor="res-time">Choose time</label>
      <select
        id="res-time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        required
        {...fieldProps("time")}
      >
        {availableTimes.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      {renderError("time")}

      <label htmlFor="guests">Number of guests</label>
      <input
        type="number"
        id="guests"
        min={MIN_GUESTS}
        max={MAX_GUESTS}
        step="1"
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
        required
        {...fieldProps("guests")}
      />
      {renderError("guests")}

      <label htmlFor="occasion">Occasion</label>
      <select
        id="occasion"
        value={occasion}
        onChange={(e) => setOccasion(e.target.value)}
        required
        {...fieldProps("occasion")}
      >
        {OCCASIONS.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {renderError("occasion")}

      <input
        className="button"
        type="submit"
        value="Make your reservation"
        disabled={!isValid}
        aria-label="On Click"
      />
    </form>
  );
}

export default BookingForm;
