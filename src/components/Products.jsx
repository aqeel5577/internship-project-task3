import ProductCard from "./ProductCard";

import product1 from "../assets/product1.png";
import product2 from "../assets/product2.png";
import product3 from "../assets/product3.png";

function Products() {
    return (
        <section className="products" id="products" data-aos="fade-right">
            <h2>Our Products</h2>

            <div className="product-list">
                <ProductCard image={product1}
                 name="Product 1" 
                 price="$19" />

                <ProductCard image={product2}
                 name="Product 2" 
                 price="$29" />
                 
                <ProductCard image={product3}
                 name="Product 3" 
                 price="$39" />
            </div>
        </section>
    );
}

export default Products;