function CallToAction() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Welcome to Little Lemon</p>
          <h1 id="hero-title">
            A little sunshine,
            <br />
            <em>on your plate.</em>
          </h1>
          <p className="hero-description">
            The joy of being together meets the fresh, simple flavors of
            Mediterranean cooking.
          </p>
          <a className="button" href="#menu">
            Discover the menu <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-circle">
            <div className="lemon-shape">
              <span />
            </div>
          </div>
          <span className="art-caption">Fresh by nature.</span>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
