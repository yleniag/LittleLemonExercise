function BookingPage() {
  return (
    <section className="booking container" aria-labelledby="booking-title">
      <h1 id="booking-title">Reserve a table</h1>
      <form className="booking-form">
        <label htmlFor="res-date">Choose date</label>
        <input type="date" id="res-date" />

        <label htmlFor="res-time">Choose time</label>
        <select id="res-time">
          <option>17:00</option>
          <option>18:00</option>
          <option>19:00</option>
          <option>20:00</option>
          <option>21:00</option>
          <option>22:00</option>
        </select>

        <label htmlFor="guests">Number of guests</label>
        <input type="number" id="guests" min="1" max="10" defaultValue="1" />

        <label htmlFor="occasion">Occasion</label>
        <select id="occasion">
          <option>Birthday</option>
          <option>Anniversary</option>
        </select>

        <input className="button" type="submit" value="Make your reservation" />
      </form>
    </section>
  );
}

export default BookingPage;
