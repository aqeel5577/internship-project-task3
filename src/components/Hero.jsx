import hero from "../assets/hero.png";

function Hero() {

    function scrollProducts() {
        document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    }
    return (
        <section className="hero" id="home" data-aos= "fade-up">
            <div className="hero-content">
                <h1>Welcome to ShopEase</h1>
                <p>Your one-stop shop for quality products!</p>
            <button className="shop-btn" onClick={scrollProducts}>Shop Now</button>
            </div>
            <div className="hero-image">
                <img src={hero} alt="Hero" />
            </div>
        </section>
    );
}

export default Hero;