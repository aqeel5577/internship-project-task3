function Pricing() {
    function selectPlan(planName) {
        const confirmPlan = window.confirm(`Are you sure you want to select the ${planName} plan?`);
        if (confirmPlan) {
            alert(`congratulation! ${planName} plan selected successfully!`);
        }
    }
  return (
    <section className="pricing" id="pricing" data-aos="zoom-in">

      <h2>Choose Your Plan</h2>

      <p className="pricing-subtitle">
        Flexible plans for individuals and businesses.
      </p>

      <div className="pricing-container">

        <div className="price-card">
          <h3>Basic</h3>
          <h1>$19</h1>
          <p>/month</p>

          <ul>
            <li>✔️ 5 Projects</li>
            <li>✔️ 10 GB Storage</li>
            <li>✔️ Email Support</li>
          </ul>

          <button onClick={() => selectPlan("Basic")}>Select Plan</button>
        </div>

        <div className="price-card popular">
          <span className="badge">Most Popular</span>

          <h3>Pro</h3>
          <h1>$49</h1>
          <p>/month</p>

          <ul>
            <li>✔️ Unlimited Projects</li>
            <li>✔️ 100 GB Storage</li>
            <li>✔️ Priority Support</li>
          </ul>

          <button onClick={() => selectPlan("Pro")}>Select Plan</button>
        </div>

        <div className="price-card">
          <h3>Enterprise</h3>
          <h1>$99</h1>
          <p>/month</p>

          <ul>
            <li>✔️ Unlimited Everything</li>
            <li>✔️ Dedicated Manager</li>
            <li>✔️ 24/7 Support</li>
          </ul>

          <button onClick={() => selectPlan("Enterprise")}>Select Plan</button>
        </div>

      </div>

    </section>
  );
}

export default Pricing;