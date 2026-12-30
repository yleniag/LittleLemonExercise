const specials = [
  {
    id: 1,
    name: "Greek salad",
    price: "$12.99",
    description:
      "Crisp lettuce, peppers, olives and feta cheese, finished with garlic and rosemary croutons.",
  },
  {
    id: 2,
    name: "Bruschetta",
    price: "$5.99",
    description:
      "Grilled bread smeared with garlic and seasoned with salt and olive oil.",
  },
  {
    id: 3,
    name: "Lemon dessert",
    price: "$5.00",
    description:
      "Grandma's recipe, made with fresh Mediterranean lemons and a touch of sunshine.",
  },
];

function Specials() {
  return (
    <section
      className="specials container"
      id="menu"
      aria-labelledby="menu-title"
    >
      <div className="intro">
        <div>
          <p className="eyebrow dark-eyebrow">At the table with us</p>
          <h2 id="menu-title">
            Simple. Fresh.
            <br />
            <em>Delicious.</em>
          </h2>
        </div>
        <div className="intro-copy">
          <p>
            Wholesome ingredients and Mediterranean inspiration: every dish is
            an invitation to take a break and share something good.
          </p>
          <span className="small-detail">GOOD FOOD · GREAT COMPANY</span>
        </div>
      </div>
      <ul className="specials-grid">
        {specials.map((dish) => (
          <li className="special-card" key={dish.id}>
            <div className="special-header">
              <h3>{dish.name}</h3>
              <span className="special-price">{dish.price}</span>
            </div>
            <p>{dish.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Specials;
