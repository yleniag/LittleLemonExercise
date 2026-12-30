import { Link } from "react-router-dom";

function ConfirmedBooking() {
  return (
    <section className="booking container" aria-labelledby="confirmed-title">
      <h1 id="confirmed-title">Booking confirmed</h1>
      <p>
        Thank you! Your table has been reserved. We look forward to seeing you
        at Little Lemon.
      </p>
      <Link className="button" to="/">
        Back to home
      </Link>
    </section>
  );
}

export default ConfirmedBooking;
