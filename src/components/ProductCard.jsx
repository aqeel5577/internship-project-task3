function ProductCard({image, name, price})
{
    function buyNow(productName) {
        alert('Thank you for buying ${productName}!');
    }
    return (
        <div className="product-card">
            <img src={image} alt={name} />
            <h3>{name}</h3>
            <p>{price}</p>
            <button className="buy-btn" onClick={() => buyNow(name)}>Buy Now</button>
        </div>
    );
}

export default ProductCard;