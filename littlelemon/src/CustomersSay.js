const testimonials = [
  {
    id: 1,
    name: "Sara M.",
    rating: 5,
    text: "The Greek salad is the best I've ever had. Warm, welcoming place.",
  },
  {
    id: 2,
    name: "John D.",
    rating: 5,
    text: "Fresh ingredients and friendly staff. The lemon dessert is a must.",
  },
  {
    id: 3,
    name: "Elena R.",
    rating: 4,
    text: "A lovely spot to share a meal with friends. We will be back.",
  },
];

function CustomersSay() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title">What our customers say</h2>
        <ul className="testimonials-grid">
          {testimonials.map((t) => (
            <li className="testimonial-card" key={t.id}>
              <p
                className="stars"
                role="img"
                aria-label={`${t.rating} out of 5 stars`}
              >
                {"★".repeat(t.rating)}
                {"☆".repeat(5 - t.rating)}
              </p>
              <p>“{t.text}”</p>
              <div className="customer">
                <span className="avatar" aria-hidden="true">
                  {t.name.charAt(0)}
                </span>
                <span className="customer-name">{t.name}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CustomersSay;
