import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./ItemPage.css";

function ItemPage() {
  const { id: productId } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/" + productId)
      .then((response) => response.json())
      .then((info) => setProduct(info));
  }, [productId]);

  if (!product) return <div className="loading">Loading...</div>;

  return (
    <div className="item-page">
      <Link to="/shop" className="back-link">← Back to Shop</Link>
      
      <div className="item-container">
        <div className="item-image">
          <img src={product.image} alt={product.title} />
        </div>
        
        <div className="item-details">
          <h1>{product.title}</h1>
          <p className="item-price">${product.price}</p>
          <p className="item-description">{product.description}</p>
          <div className="item-rating">
            ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
          </div>
          <div className="item-buttons">
            <button>Add to Cart</button>
            <button>Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemPage;
