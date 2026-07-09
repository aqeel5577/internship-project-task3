function Testimonials() {
  return (
    <section className="testimonials" id="testimonials" data-aos="fade-left">

      <h2>What Our Customers Say</h2>

      <p className="testimonial-subtitle">
        Trusted by thousands of happy customers.
      </p>

      <div className="testimonial-container">

        <div className="testimonial-card">
          <h3>Ali Khan</h3>
          <p className="stars">⭐⭐⭐⭐⭐</p>

          <p>
            This platform completely changed the way we manage our business.
            Highly recommended!
          </p>
        </div>

        <div className="testimonial-card">
          <h3>Sarah Ahmed</h3>
          <p className="stars">⭐⭐⭐⭐⭐</p>

          <p>
            Beautiful design, fast performance, and excellent customer support.
          </p>
        </div>

        <div className="testimonial-card">
          <h3>Adeba Shah</h3>
          <p className="stars">⭐⭐⭐⭐⭐</p>

          <p>
            The best SaaS dashboard I have ever used. Easy and modern.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Testimonials;