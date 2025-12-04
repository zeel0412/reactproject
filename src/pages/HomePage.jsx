import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      window.location.href = "/login";
      return;
    }

    fetch("https://fakestoreapi.com/products?limit=6")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="home-page">
      <div className="home-header">
        <h1>Welcome</h1>
        <Link to="/shop" className="shop-link">
          Go To Shop
        </Link>
      </div>

      <div className="products-list">
        {products.map((product) => (
          <div key={product.id} className="product-item">
            <Link to={`/item/${product.id}`}>
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p className="price">${product.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
