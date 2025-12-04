import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./ShopPage.css";

function ShopPage() {
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((productList) => setAllProducts(productList));
  }, []);

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1>Shop</h1>
        <p>Pick something you like</p>
      </div>

      <div className="products-grid">
        {allProducts.map((singleProduct) => (
          <div key={singleProduct.id} className="product-card">
            <Link to={`/item/${singleProduct.id}`}>
              <div className="product-image">
                <img src={singleProduct.image} alt={singleProduct.title} />
              </div>
              <div className="product-info">
                <h3>{singleProduct.title}</h3>
                <p className="product-price">${singleProduct.price}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShopPage;
